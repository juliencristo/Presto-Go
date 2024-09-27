/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  /** Date custom scalar type */
  Date: { input: any; output: any };
};

export enum CacheControlScope {
  Private = "PRIVATE",
  Public = "PUBLIC"
}

export type City = {
  __typename?: "City";
  coordinates: Coordinates;
  id: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
  postcode: Scalars["String"]["output"];
  restaurants?: Maybe<Array<Restaurant>>;
  weather: Weather;
};

export type CityNameFilter = {
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type CityWhereInput = {
  id?: InputMaybe<Scalars["Int"]["input"]>;
  latitude?: InputMaybe<Scalars["Float"]["input"]>;
  longitude?: InputMaybe<Scalars["Float"]["input"]>;
  name?: InputMaybe<CityNameFilter>;
  postcode?: InputMaybe<Scalars["String"]["input"]>;
};

export type Coordinates = {
  __typename?: "Coordinates";
  latitude: Scalars["Float"]["output"];
  longitude: Scalars["Float"]["output"];
};

export type Cuisine = {
  __typename?: "Cuisine";
  id: Scalars["Int"]["output"];
  label: Scalars["String"]["output"];
  restaurants?: Maybe<Array<Restaurant>>;
};

export type Manager = {
  __typename?: "Manager";
  email: Scalars["String"]["output"];
  firstname: Scalars["String"]["output"];
  id: Scalars["Int"]["output"];
  lastname: Scalars["String"]["output"];
  phone: Scalars["String"]["output"];
  restaurants?: Maybe<Array<Restaurant>>;
};

export type ManagerWhereInput = {
  email?: InputMaybe<Scalars["String"]["input"]>;
  firstname?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["Int"]["input"]>;
  lastname?: InputMaybe<Scalars["String"]["input"]>;
  phone?: InputMaybe<Scalars["String"]["input"]>;
};

export type Mutation = {
  __typename?: "Mutation";
  createCity?: Maybe<City>;
  createCuisine?: Maybe<Cuisine>;
  createManager?: Maybe<Manager>;
  createRestaurant?: Maybe<Restaurant>;
  deleteCity?: Maybe<City>;
  deleteCuisine?: Maybe<Cuisine>;
  deleteManager?: Maybe<Manager>;
  deleteRestaurant?: Maybe<Restaurant>;
  updateCity?: Maybe<City>;
  updateManager?: Maybe<Manager>;
  updateRestaurant?: Maybe<Restaurant>;
};

export type MutationCreateCityArgs = {
  data: NewCity;
};

export type MutationCreateCuisineArgs = {
  label?: InputMaybe<Scalars["String"]["input"]>;
};

export type MutationCreateManagerArgs = {
  data: NewManager;
};

export type MutationCreateRestaurantArgs = {
  data: NewRestaurant;
};

export type MutationDeleteCityArgs = {
  id?: InputMaybe<Scalars["Int"]["input"]>;
  postcode?: InputMaybe<Scalars["String"]["input"]>;
};

export type MutationDeleteCuisineArgs = {
  id: Scalars["Int"]["input"];
};

export type MutationDeleteManagerArgs = {
  id?: InputMaybe<Scalars["Int"]["input"]>;
};

export type MutationDeleteRestaurantArgs = {
  id: Scalars["Int"]["input"];
};

export type MutationUpdateCityArgs = {
  data: UpdatedCity;
};

export type MutationUpdateManagerArgs = {
  data?: InputMaybe<UpdatedManager>;
  id: Scalars["Int"]["input"];
};

export type MutationUpdateRestaurantArgs = {
  data: UpdatedRestaurant;
};

export type NewCity = {
  latitude: Scalars["Float"]["input"];
  longitude: Scalars["Float"]["input"];
  name: Scalars["String"]["input"];
  postcode: Scalars["String"]["input"];
};

export type NewManager = {
  email: Scalars["String"]["input"];
  firstname: Scalars["String"]["input"];
  lastname: Scalars["String"]["input"];
  phone: Scalars["String"]["input"];
};

export type NewRestaurant = {
  address: Scalars["String"]["input"];
  cityId: Scalars["Int"]["input"];
  cuisinesIds?: InputMaybe<Array<Scalars["Int"]["input"]>>;
  description: Scalars["String"]["input"];
  managerId: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
  terrace: Scalars["Boolean"]["input"];
};

export type Person = {
  __typename?: "Person";
  age: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
  partner: Person;
};

export type Prediction = {
  __typename?: "Prediction";
  condition: Scalars["String"]["output"];
  date: Scalars["Date"]["output"];
  temperature: Scalars["Float"]["output"];
};

export type Query = {
  __typename?: "Query";
  cities: Array<City>;
  city?: Maybe<City>;
  cuisine?: Maybe<Cuisine>;
  cuisines: Array<Cuisine>;
  hello: Scalars["String"]["output"];
  manager?: Maybe<Manager>;
  managers: Array<Manager>;
  people?: Maybe<Array<Maybe<Person>>>;
  person?: Maybe<Person>;
  restaurant?: Maybe<Restaurant>;
  restaurants: Array<Restaurant>;
};

export type QueryCitiesArgs = {
  where?: InputMaybe<CityWhereInput>;
};

export type QueryCityArgs = {
  id: Scalars["Int"]["input"];
};

export type QueryCuisineArgs = {
  id: Scalars["Int"]["input"];
};

export type QueryManagerArgs = {
  id: Scalars["Int"]["input"];
};

export type QueryManagersArgs = {
  where?: InputMaybe<ManagerWhereInput>;
};

export type QueryPersonArgs = {
  id: Scalars["Int"]["input"];
};

export type QueryRestaurantArgs = {
  id: Scalars["Int"]["input"];
};

export type QueryRestaurantsArgs = {
  where?: InputMaybe<RestaurantWhereInput>;
};

export type Restaurant = {
  __typename?: "Restaurant";
  address: Scalars["String"]["output"];
  city: City;
  cuisines?: Maybe<Array<Cuisine>>;
  description: Scalars["String"]["output"];
  id: Scalars["Int"]["output"];
  manager: Manager;
  name: Scalars["String"]["output"];
  terrace: Scalars["Boolean"]["output"];
};

export type RestaurantNameFilter = {
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type RestaurantWhereInput = {
  address?: InputMaybe<Scalars["String"]["input"]>;
  cityId?: InputMaybe<Scalars["Int"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["Int"]["input"]>;
  managerId?: InputMaybe<Scalars["Int"]["input"]>;
  name?: InputMaybe<RestaurantNameFilter>;
  terrace?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type UpdatedCity = {
  id: Scalars["Int"]["input"];
  latitude?: InputMaybe<Scalars["Float"]["input"]>;
  longitude?: InputMaybe<Scalars["Float"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  postcode?: InputMaybe<Scalars["String"]["input"]>;
};

export type UpdatedManager = {
  email?: InputMaybe<Scalars["String"]["input"]>;
  firstname?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["Int"]["input"];
  lastname?: InputMaybe<Scalars["String"]["input"]>;
  phone?: InputMaybe<Scalars["String"]["input"]>;
};

export type UpdatedRestaurant = {
  address?: InputMaybe<Scalars["String"]["input"]>;
  cityId?: InputMaybe<Scalars["Int"]["input"]>;
  cuisinesIds?: InputMaybe<Array<Scalars["Int"]["input"]>>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["Int"]["input"];
  managerId?: InputMaybe<Scalars["Int"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  terrace?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type Weather = {
  __typename?: "Weather";
  forecast: Array<Maybe<Prediction>>;
};

export type CitiesQueryVariables = Exact<{
  where?: InputMaybe<CityWhereInput>;
}>;

export type CitiesQuery = {
  __typename?: "Query";
  cities: Array<{
    __typename?: "City";
    id: number;
    name: string;
    coordinates: {
      __typename?: "Coordinates";
      latitude: number;
      longitude: number;
    };
    restaurants?: Array<{ __typename?: "Restaurant"; id: number }> | null;
  }>;
};

export type CityQueryVariables = Exact<{
  id: Scalars["Int"]["input"];
}>;

export type CityQuery = {
  __typename?: "Query";
  city?: {
    __typename?: "City";
    id: number;
    name: string;
    coordinates: {
      __typename?: "Coordinates";
      latitude: number;
      longitude: number;
    };
    weather: {
      __typename?: "Weather";
      forecast: Array<{
        __typename?: "Prediction";
        condition: string;
        date: any;
        temperature: number;
      } | null>;
    };
    restaurants?: Array<{
      __typename?: "Restaurant";
      name: string;
      description: string;
      cuisines?: Array<{ __typename?: "Cuisine"; label: string }> | null;
    }> | null;
  } | null;
};

export type MutationMutationVariables = Exact<{
  id?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type MutationMutation = {
  __typename?: "Mutation";
  deleteCity?: {
    __typename?: "City";
    id: number;
    name: string;
    postcode: string;
  } | null;
};

export const CitiesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Cities" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "where" }
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "CityWhereInput" }
          }
        }
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "cities" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "where" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "where" }
                }
              }
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "coordinates" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "latitude" }
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "longitude" }
                      }
                    ]
                  }
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "restaurants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    }
  ]
} as unknown as DocumentNode<CitiesQuery, CitiesQueryVariables>;
export const CityDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "City" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } }
          }
        }
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "city" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } }
              }
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "coordinates" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "latitude" }
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "longitude" }
                      }
                    ]
                  }
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "weather" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "forecast" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "condition" }
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "date" }
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "temperature" }
                            }
                          ]
                        }
                      }
                    ]
                  }
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "restaurants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" }
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "cuisines" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "label" }
                            }
                          ]
                        }
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    }
  ]
} as unknown as DocumentNode<CityQuery, CityQueryVariables>;
export const MutationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "Mutation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } }
        }
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteCity" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } }
              }
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "postcode" } }
              ]
            }
          }
        ]
      }
    }
  ]
} as unknown as DocumentNode<MutationMutation, MutationMutationVariables>;
