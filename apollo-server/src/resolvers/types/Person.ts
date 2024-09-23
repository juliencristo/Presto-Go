import { Person } from "../../dataset/types";
import people from "../../dataset/people";

export default {
  partner: (parent: Person): Person | undefined =>
    people.find((person) => person.id === parent.partner),
  age: ({ birthdate }: Person): number =>
    Math.floor(
      (new Date().getTime() - new Date(birthdate).getTime()) / 31557600000,
    ),
};
