import { PersonResolvers } from "../../types";

const PersonResolver: PersonResolvers = {
  partner: (parent, args, { sources }) =>
    sources.local.person.getRelated(parent.id, "partner"),
  age: ({ birthdate }): number =>
    Math.floor(
      (new Date().getTime() - new Date(birthdate).getTime()) / 31557600000
    )
};

export default PersonResolver;
