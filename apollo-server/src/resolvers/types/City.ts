import { City, Restaurant } from "@prisma/client";
import WeatherAPI from "../../datasources/WeatherAPI";
import { Context } from "../..";

export default {
  restaurants: (
    { id }: City,
    _: any,
    { sources }: Context,
  ): Promise<Restaurant[]> =>
    sources.database.city.getRelated(id, "restaurants"),
  /* This is an alternative way to write the resolver:
    prisma.restaurants.findMany({
      where: {
        cityId: id
      }
    }),
   */
  coordinates: ({
    latitude,
    longitude,
  }: City): {
    latitude: number;
    longitude: number;
  } => ({ latitude, longitude }),
  weather: ({ latitude, longitude }: City, args, { sources }) => {
    return sources.weather.findByCoordinates({ latitude, longitude });
  },
};
