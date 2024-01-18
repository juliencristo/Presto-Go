import Restaurant from './Restaurant';
import City from './City';

const { createRestaurant, updateRestaurant, deleteRestaurant } = Restaurant;
const { createCity, updateCity, deleteCity } = City;

export default {
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  createCity,
  updateCity,
  deleteCity
};