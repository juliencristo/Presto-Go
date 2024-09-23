# 08 - Challenge #02 - Correction

> 💡 This correction will not go into the details of the implementation of the types and resolvers. You can find the complete code in the `src` folder.

## 1. Schemas

In the `src/schemas` folder, we added the different queries and mutations in the `Query.graphql` and `Mutation.graphql`
files.

| Query / Mutation 🧬 | État | Détails                                                                                                                |
|---------------------|:----:|:-----------------------------------------------------------------------------------------------------------------------|
|                     |      |                                                                                                                        |
| restaurants         |  ✅   | Get the list of all the restaurants. The results can be filtered.                                                      |
| restaurant          |  ✅   | Get a restaurant by its identifier.                                                                                    |
| managers            |  🚧  | Get the list of all the managers. The results can be filtered.                                                         |
| manager             |  🚧  | Get a manager by its identifier.                                                                                       |
| cities              |  🚧  | Get the list of all the cities. The results can be filtered and include the weather forecast for the 7 following days. |
| city                |  🚧  | Get a city by its identifier. The results can include the weather forecast for the 7 following days.                   |
| cuisines            |  🚧  | Get the list of all the cuisines.                                                                                      |
| cuisine             |  🚧  | Get a cuisine by it's identifier.                                                                                      |
| createRestaurant    |  ✅   | Create a restaurant.                                                                                                   |
| updateRestaurant    |  ✅   | Update a restaurant.                                                                                                   |
| deleteRestaurant    |  ✅   | Delete a restaurant.                                                                                                   |
| createManager       |  🚧  | Create a manager.                                                                                                      |
| updateManager       |  🚧  | Update a manager.                                                                                                      |
| deleteManager       |  🚧  | Delete a manager by its identifier. The manager must not have a restaurant associated.                                 |
| createCity          |  ✅   | Create a city.                                                                                                         |
| updateCity          |  ✅   | Update a city.                                                                                                         |
| deleteCity          |  ✅   | Delete a city using its identifier or postcode. The city must not have a restaurant associated.                        |
| createCuisine       |  🚧  | Create a cuisine.                                                                                                      |
| deleteCuisine       |  🚧  | Delete a cuisine by its identifier or label.                                                                           |

We also created a `Weather` type in the `src/schemas/types/Weather.graphql` file.

<details>
<summary><code>src/schemas/Query.graphql</code></summary>

```graphql
scalar Date

type Prediction {
    date: Date!
    temperature: Float!
    condition: String!
}

type Weather {
    forecast: [Prediction]!
}
```

</details>

The `Date` type doesn't exist in GraphQL. The `Date` scalar type is defined in the `src/resolvers/scalars/Date.ts` file.

> [Custom scalars](https://www.apollographql.com/docs/apollo-server/schema/custom-scalars/)

We'll not enter into the details here. The documentation illustrates the implementation of a custom scalar type using a `Date` type as well.

## 2. Resolvers

In the `src/resolvers` folder, we added the different resolvers in the `Query.ts` and files in the `mutations` folder.

| Query / Mutation 🧬 | État | Détails                                                                                                                |
|---------------------|:----:|:-----------------------------------------------------------------------------------------------------------------------|
|                     |      |                                                                                                                        |
| restaurants         |  ✅   | Get the list of all the restaurants. The results can be filtered.                                                      |
| restaurant          |  ✅   | Get a restaurant by its identifier.                                                                                    |
| managers            |  ✅   | Get the list of all the managers. The results can be filtered.                                                         |
| manager             |  ✅   | Get a manager by its identifier.                                                                                       |
| cities              |  🚧  | Get the list of all the cities. The results can be filtered and include the weather forecast for the 7 following days. |
| city                |  🚧  | Get a city by its identifier. The results can include the weather forecast for the 7 following days.                   |
| cuisines            |  ✅   | Get the list of all the cuisines.                                                                                      |
| cuisine             |  ✅   | Get a cuisine by it's identifier.                                                                                      |
| createRestaurant    |  ✅   | Create a restaurant.                                                                                                   |
| updateRestaurant    |  ✅   | Update a restaurant.                                                                                                   |
| deleteRestaurant    |  ✅   | Delete a restaurant.                                                                                                   |
| createManager       |  ✅   | Create a manager.                                                                                                      |
| updateManager       |  ✅   | Update a manager.                                                                                                      |
| deleteManager       |  ✅   | Delete a manager by its identifier. The manager must not have a restaurant associated.                                 |
| createCity          |  ✅   | Create a city.                                                                                                         |
| updateCity          |  ✅   | Update a city.                                                                                                         |
| deleteCity          |  ✅   | Delete a city using its identifier or postcode. The city must not have a restaurant associated.                        |
| createCuisine       |  ✅   | Create a cuisine.                                                                                                      |
| deleteCuisine       |  ✅   | Delete a cuisine by its identifier or label.                                                                           |

We just have to finish implementing the resolvers for the `weather` field in the `src/resolvers/types/City.ts` file.

## 3. Using the Tomorrow API

We'll use the [Tomorrow Api](https://docs.tomorrow.io/reference/welcome) to get the weather forecast for a city.

First, we'll create a `src/services/WeatherAPI.ts` file to implement the `WeatherAPI` class. The API need an API key to work. You can create a free account on the [Tomorrow website](https://www.tomorrow.io/weather-api/) to get an API key. We'll save this API key in the `.env` file as `WEATHER_API_KEY`.

We'll use `dotenv` to load the environment variables from the `.env` file. We'll also use `axios` to send HTTP requests to the Tomorrow API.

```bash
@npm install axios dotenv
```

This command will work if you had set an alias to run `npm` commands in the Docker container.  
Else, you can run the following command to install the packages in the container:

```bash
npm run docker:install axios dotenv
```

We'll import `dotenv` at the top of the `src/index.ts` file to load the environment variables.

```typescript
import dotenv from "dotenv";

// (...)

dotenv.config();

// (...)
```

<details>
<summary><code>src/services/WeatherAPI.ts</code></summary>

```typescript
import axios from "axios";

export type Weather = {
  forecast: {
    date: Date,
    temperature: number,
    condition: string
  }[]
};

class WeatherAPI {
  // Axios instance is created with pre-configured "baseURL" for tomorrow's API.
  static api = axios.create({
    baseURL: "https://api.tomorrow.io/v4"
  });

  // Asynchronous method 'findByCoordinates' is defined to fetch weather forecast for given coordinates.
  // It is an object that should contain 'latitude' and 'longitude' properties.
  static async findByCoordinates({latitude, longitude}: { latitude: number, longitude: number }): Promise<Weather> {
    // Build the URL for the API request. Uses latitude and longitude and the API key from environment variables.
    const url: string = `/weather/forecast?location=${latitude},${longitude}&timesteps=hourly&apikey=${process.env.WEATHER_API_KEY}`;

    // Send a GET request to the constructed URL and destructure 'data' from the response.
    const {data} = await WeatherAPI.api.get(url);

    // Map over the 'timelines.hourly' array in 'data' object to return a new object for each day containing date, temperature and weather condition.
    const forecast = data.timelines.hourly.map( ( { time, values:{ temperature, weatherCode }} )  => {
      return ({
        date: new Date(time), // Convert the 'dt' timestamp to a JavaScript Date object
        temperature, // Temperature for the day
        condition: (weatherCode) => {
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
        } // Weather condition
      });
    });

    // Returns an object with a single property 'forecast' that contains the array of day objects.
    return {forecast};
  }

}

export default WeatherAPI;
```

</details>

We had to get the weather forecast for a city using its coordinates. By checking the documentation, we can see that the response includes a `daily` array containing the weather forecast for the 7 following days. Each day object contains a `dt` property that is a timestamp. We'll convert this timestamp to a JavaScript `Date` object. We'll also get the temperature and the weather condition for each day.

To use the service in our `src/resolvers/types/City.ts` file, we'll import the `WeatherAPI` class and resolve the `weather` field.

<details>
<summary><code>src/resolvers/types/City.ts</code></summary>

```typescript
import WeatherAPI from "../../services/WeatherAPI";
import { Weather } from "../../services/WeatherAPI";

export default {
  // (...)
  weather: ({latitude, longitude}: { latitude: number, longitude: number }): Promise<Weather> =>
    WeatherAPI.findByCoordinates({latitude, longitude})
};
```

</details>

> ⚠️ It is preferable to get the weather only when querying for a single city. If we get the weather for all the cities, we'll make a lot of requests to the Tomorrow API. This is not a good practice (and the API will probably block us, being limited for free accounts).

---

We'll see the use of `RESTDataSource` in the next section.