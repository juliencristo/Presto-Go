import { City, Cuisine, Manager, Restaurant } from "@prisma/client";

export interface RestaurantModel extends Restaurant {}
export interface CityModel extends City {}
export interface ManagerModel extends Manager {}
export interface CuisineModel extends Cuisine {}