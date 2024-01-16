import { Person } from "../dataset/types";
import people from "../dataset/people";

export default {
  hello: (): string => "Hello world!",
  people: (): Person[] => people,
  person: (_: any, {id}: { id: number }): Person | undefined =>
    people.find((person) => person.id === id),
  // The queries could also be named getRestaurants, getRestaurant, etc...
  // It must match the name of the queries in the schema.
  restaurants: () => null,
  managers: () => null,
  cities: () => null,
  cuisines: () => null,

};