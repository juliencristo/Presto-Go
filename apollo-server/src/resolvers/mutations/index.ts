import Restaurant from "./Restaurant";
import City from "./City";
import Manager from "./Manager";
import Cuisine from "./Cuisine";

const { createRestaurant, updateRestaurant, deleteRestaurant } = Restaurant;
const { createCity, updateCity, deleteCity } = City;
const { createManager, updateManager, deleteManager } = Manager;
const { createCuisine, deleteCuisine } = Cuisine;

export default {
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
  deleteCuisine,
};
