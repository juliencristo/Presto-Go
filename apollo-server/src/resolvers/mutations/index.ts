import { MutationResolvers } from "../../types";
import RestaurantMutation from "./Restaurant.mutation.resolver";
import CityMutation from "./City.mutation.resolver";
import CuisineMutation from "./Cuisine.mutation.resolver";
import ManagerMutation from "./Manager.mutation.resolver";

const { createRestaurant, updateRestaurant, deleteRestaurant } =
  RestaurantMutation;
const { createCity, updateCity, deleteCity } = CityMutation;
const { createManager, updateManager, deleteManager } = ManagerMutation;
const { createCuisine, deleteCuisine } = CuisineMutation;

const Mutation: MutationResolvers = {
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  createCity,
  updateCity,
  deleteCity,
  createManager,
  updateManager,
  deleteManager,
  createCuisine,
  deleteCuisine
};

export default Mutation;
