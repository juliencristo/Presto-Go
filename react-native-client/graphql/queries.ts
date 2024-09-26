import { gql } from "./types/gql";

export const GET_CITIES = gql(`
  query Cities($where: CityWhereInput) {
    cities(where: $where) {
      id
      name
      coordinates {
        latitude
        longitude
      }
    }
  }
`);
