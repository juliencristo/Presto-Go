import axios from "axios";

export type Weather = {
  forecast: {
    date: Date;
    temperature: number;
    condition: string;
  }[];
};

// Asynchronous method 'findByCoordinates' is defined to fetch weather forecast for given coordinates.
// It is an object that should contain 'latitude' and 'longitude' properties.
class WeatherAPI {
  // Axios instance is created with pre-configured "baseURL" for tomorrow's API.
  static api = axios.create({
    baseURL: "https://api.tomorrow.io/v4/weather",
  });

  static getCondition(weatherCode): string {
    return {
      "0": "Unknown",
      "1000": "Clear, Sunny",
      "1100": "Mostly Clear",
      "1101": "Partly Cloudy",
      "1102": "Mostly Cloudy",
      "1001": "Cloudy",
      "2000": "Fog",
      "2100": "Light Fog",
      "4000": "Drizzle",
      "4001": "Rain",
      "4200": "Light Rain",
      "4201": "Heavy Rain",
      "5000": "Snow",
      "5001": "Flurries",
      "5100": "Light Snow",
      "5101": "Heavy Snow",
      "6000": "Freezing Drizzle",
      "6001": "Freezing Rain",
      "6200": "Light Freezing Rain",
      "6201": "Heavy Freezing Rain",
      "7000": "Ice Pellets",
      "7101": "Heavy Ice Pellets",
      "7102": "Light Ice Pellets",
      "8000": "Thunderstorm",
    }[weatherCode];
  }

  static async findByCoordinates({
    latitude,
    longitude,
  }: {
    latitude: number;
    longitude: number;
  }): Promise<Weather> {
    // Build the URL for the API request. Uses latitude and longitude and the API key from environment variables.
    const url: string = `/forecast?location=${latitude},${longitude}&timesteps=daily&units=metric&apikey=${process.env.WEATHER_API_KEY}`;

    // Send a GET request to the constructed URL and destructure 'data' from the response.
    const { data } = await WeatherAPI.api.get(url);

    const forecast = data.timelines.daily.map(({ time, values }) => {
      return {
        date: new Date(time),
        temperature: values.temperatureAvg,
        condition: WeatherAPI.getCondition(values.weatherCodeMax),
      };
    });

    return { forecast };
  }
}

export default WeatherAPI;
