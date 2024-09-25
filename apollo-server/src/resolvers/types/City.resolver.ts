import { CityResolvers } from "../../types";

const CityResolver: CityResolvers = {
  restaurants: ({ id }, _, { sources }) =>
    sources.database.city.getRelated(id, "restaurants"),
  coordinates: ({ latitude, longitude }) => ({ latitude, longitude }),
  weather: ({ latitude, longitude }, args, { sources }) => {
    return sources.rest.weather.findByCoordinates({ latitude, longitude });
  }
};

export default CityResolver;
