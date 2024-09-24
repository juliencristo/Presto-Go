import { Person } from "../../dataset/types";
import people from "../../dataset/people";
import { Context } from "../..";

export default {
  partner: (parent: Person, args, { sources }: Context): Promise<Person> =>
    sources.database.person.getRelated(parent.id, "partner"),
  age: ({ birthdate }: Person): number =>
    Math.floor(
      (new Date().getTime() - new Date(birthdate).getTime()) / 31557600000,
    ),
};
