import { cacheControlFromInfo } from "@apollo/cache-control-types";
import { CityResolvers } from "../../types";

const CityResolver: CityResolvers = {
  restaurants: ({ id }, _, { sources }) =>
    sources.database.city.getRelated(id, "restaurants"),
  coordinates: ({ latitude, longitude }, args, context, info) => { 
    const cacheControl = cacheControlFromInfo(info);
    cacheControl.setCacheHint({ maxAge: 480 });
    return { latitude, longitude };
  },
  weather: ({ latitude, longitude }, args, { sources }) => {
    return sources.rest.weather.findByCoordinates({ latitude, longitude });
  }
};

export default CityResolver;