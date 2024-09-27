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
      restaurants {
        id
      }
    }
  }
`);

export const GET_CITY = gql(`
  query City($id: Int!) {
    city(id: $id) {
      id
      name
      coordinates {
        latitude
        longitude
      }
      weather {
        forecast {
          condition
          date
          temperature
        }
      }
      restaurants {
        name
        description
        cuisines {
          id
          label
        }
      }
    }
  }
`);

export const DELETE_CITY = gql(`
  mutation Mutation($id: Int) {
  deleteCity(id: $id) {
    id
    name
    postcode
  }
}`);
