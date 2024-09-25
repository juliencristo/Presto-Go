import type { CodegenConfig } from "@graphql-codegen/cli";

const configuration: CodegenConfig = {
  schema: "./src/schemas/**/*.graphql",
  generates: {
    "./src/types.ts": {
      plugins: ["typescript", "typescript-resolvers"],
      config: {
        contextType: "./index#Context",
        mappers: {
          Restaurant: "../prisma/models#RestaurantModel",
          City: "../prisma/models#CityModel",
          Manager: "../prisma/models#ManagerModel",
          Cuisine: "../prisma/models#CuisineModel",
          Person: "./dataset/people#PersonModel"
        }
      }
    }
  }
};

export default configuration;