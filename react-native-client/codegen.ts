import type { CodegenConfig } from "@graphql-codegen/cli";

const configuration: CodegenConfig = {
  schema: "http://localhost:4005",
  documents: "./graphql/queries.ts",
  generates: {
    "./graphql/types/": {
      preset: "client",
      plugins: [],
      presetConfig: {
        gqlTagName: "gql"
      }
    }
  }
};

export default configuration;
