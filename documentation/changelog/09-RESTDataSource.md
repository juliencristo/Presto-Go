# 09 - `RESTDataSource`

> [Fetching from REST](https://www.apollographql.com/docs/apollo-server/data/fetching-rest/)

We'll use the `RESTDataSource` class to fetch the meteorological data from the [Tomorrow API](https://api.tomorrow.io/) instead of the dedicated service.

## 1. Installation

First, we need to install the package we need.

```bash
npm run docker:install @apollo/datasource-rest
```

We can also uninstall Axios, since we won't need it anymore.

```bash
npm run docker:uninstall axios
```

## 2. Updating the `WeatherAPI` class

First, we'll rename the `services` folder to `datasources`.

Then, we'll update the `WeatherAPI` class to extend the `RESTDataSource` class.

<details>
<summary><code>src/datasources/WeatherAPI.ts</code></summary>


```typescript
import { DataSourceConfig, RESTDataSource } from "@apollo/datasource-rest";

export type Weather = {
  forecast: {
    date: Date,
    temperature: number,
    condition: string
  }[]
};

class WeatherAPI extends RESTDataSource {
  constructor(options: DataSourceConfig) {
    super(options);
    this.baseURL = "https://api.tomorrow.io/v4/";
  }

  // (...)
}
```

</details>

We configure the base URL of the API in the constructor.

Then we can update the `findByCoordinates` method to use the `get` method of the `RESTDataSource` class.

<details>
<summary><code>src/datasources/WeatherAPI.ts</code></summary>

```typescript
// (...)

class WeatherAPI extends RESTDataSource {
  //(...)


  // Asynchronous method 'findByCoordinates' is defined to fetch weather forecast for given coordinates.
  // It is an object that should contain 'latitude' and 'longitude' properties.
  async findByCoordinates({ latitude, longitude }: { latitude: number, longitude: number }): Promise<Weather> {
    // Calling the Tomorrow /weather/forecast API endpoint with the provided API key, location(latitude, longitude) and timesteps.
    const data = await this.get("weather/forecast", {
      params: {
        location: `${String(latitude)},${String(longitude)}`,
        timesteps: 'hourly'
      }
    });

    // Map over the 'daily' array in 'data' object to return a new object for each day containing date, temperature and weather condition.
    const forecast = data.timelines.hourly.map(({ time, values: { temperature, weatherCode } }) => {
      return ({
        date: new Date(time), // Convert the 'dt' timestamp to a JavaScript Date object
        temperature, // Temperature for the day
        condition: this.getConditionFromWeatherCode(weatherCode) // Weather condition
      });
    });

    // Returns an object with a single property 'forecast' that contains the array of day objects.
    return { forecast };
  }

  willSendRequest(_: any, request: { params: { set: (key: string, value: string) => void; }; }) {
    // It sets the 'appid' parameter with the API key stored in the environment variables.
    request.params.set("apikey", process.env.WEATHER_API_KEY);
  }

  // Return the string matching with the weatherCode
  getConditionFromWeatherCode(weatherCode:number){
    switch (weatherCode) {
      case 1000:
          return "sunny";
      case 1100:
          return "partly cloudy";
      case 1101:
          return "mostly cloudy";
      case 1001:
          return "cloudy";
      case 4001:
          return "rain";
      default:
          return "storm warning";
    }
  }
}

export default WeatherAPI;
```

</details>

We note that the `findByCoordinates` method is not static anymore. The instance `get` method use the provided configuration to make a GET request to the API and return the response.

We use the `willSendRequest` method to set the `appid` parameter with the API key stored in the environment variables and the `units` parameter to `metrics` to get the temperature in Celsius. It will automatically be called before each request.

## 3. Providing the data source to the context

We can now update the `context` function to provide the `WeatherAPI` instance to the context.

<details>
<summary><code>src/index.ts</code></summary>

```typescript
// (...)

import WeatherAPI from "./datasources/WeatherAPI";

// (...)

const {url} = await startStandaloneServer(server, {
  listen: {port: 4005},
  context: async () => {
    const { cache} = server;
    return {
      prisma,
      sources: {
        api : {
          weather: new WeatherAPI({ cache })
        }
      }
    };
  }
});

// (...)
```

</details>


We create an instance of the `WeatherAPI` class and provide it to the context (with the `cache` property of the server, in order to cache the responses).

---

### Caching

> [Caching](https://www.apollographql.com/docs/apollo-server/data/data-sources/#caching)


#### De-duplication and caching requests

Whenever a `RESTDataSource` subclass is instantiated, this instance creates an internal cache in the background. By default, `RESTDataSource` automatically de-duplicates concurrent GET requests (identified by their method and URL) and their results into this internal cache. This default behavior can be configured by overriding the `requestDeduplicationPolicyFor` method on the class.

In other words, when several identical requests are made at the same time, RESTDataSource will make only one true request to the server, and use the result to answer all identical requests. This saves resources by avoiding making the same network calls over and over again.

Note that the `appid`, along with the API key, is part of the request URL. The cache will therefore be specific to each client key with a different API key.

### Caching the responses

If no cache is provided when a `RESTDataSource` instance is created, this class will still have its internal query de-duplication mechanism, which automatically de-duplicates identical, simultaneous outgoing queries.

However, when it comes to response caching, Apollo server and the `RESTDataSource` class can use a variety of caching mechanisms (such as in-memory) to cache the responses of the REST API. This is done by providing a cache object to the `RESTDataSource` constructor

If the cache object is not provided, `RESTDataSource` will not have access to these caching features at the server level, which means that response data may not be cached.

So, even though identical requests made simultaneously will probably still be duplicated even without specifying the cache, the data acquired from these calls may not be retained for future similar requests if the cache object is not provided.

This means that if the same data is requested at different times (not simultaneously), without specifying the cache, a new network request would be made each time, which could result in slower response times and additional network traffic.

To make the most of the Apollo server's caching capabilities, it is generally recommended to pass the Apollo server's cache object to `RESTDataSource` instances.

### Limitations

The `RESTDataSource` not only provides caching functions, but also configures certain caching features by default. Depending on the HTTP `Cache-Control `header defined by the API used, the `RESTDataSource` uses an in-memory LRU cache (the least recently used) to store responses.

However, there are a few details to note. `RESTDataSource`'s caching mechanism does not cache a query response if the query URL or parameters change. Since the `findByCoordinates` function could change the URL or parameters by passing the values `{ latitude, longitude }` differently each time, the caching mechanism cannot cache the response.

If we observe that caching doesn't work despite calling `findByCoordinates` with the same parameters, one potential reason could be the API we're calling. If the API sets the `Cache-Control` header to `no-store` or `private`, this will cancel the caching mechanism.

If we look at the header of the responses obtained for the weather forecast, we can see that the `Cache-Control` header is set to `no-store`. This means that the cache will not be used for external API responses, despite the implementation.

Unfortunately, without access to server-side parameters, it is not possible to control the `Cache-Control` headers set by the server. If the server sets headers that prevent caching, then the server respects these settings and doesn't cache the response.

Finally, we should not forget that Apollo's cache is an in-memory cache, which means that all cached data will be lost when the Node.js process terminates. So, if we stop and restart our application between requests, the cache will not be preserved.

If we need more advanced caching behavior (cache persistence between process restarts, cache sharing between multiple instances, keeping cached data for a longer period of time, etc.), we can consider services like Redis or Memcached. These are fast in-memory data stores often used for caching in server environments. They can be integrated with Apollo Server using dedicated libraries.

---

## 4. Using the data source in the resolver

We can update the resolution of the `weather` field to use the `WeatherAPI` instance provided in the context.

<details>
<summary><code>src/schema/Weather.ts</code></summary>

```typescript
import { Weather } from "../../datasources/WeatherAPI";

export default {
    // (...)
  weather: ({latitude, longitude}: { latitude: number, longitude: number }, _: any, { sources }): Promise<Weather> =>
    sources.api.weather.findByCoordinates({latitude, longitude})
};

```

</details>

This doesn't change the query, but it allows us to use the `WeatherAPI` instance (with `RESTDatasource`) to fetch the data. This will allow us to use the caching mechanism provided by Apollo Server and other features of the `RESTDataSource` class.

---

We saw how to use data sources for REST APIs with Apollo Server. We can now talk, in the next section, of how to use data sources for the rest of the data.