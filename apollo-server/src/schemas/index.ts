import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { join, dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const configuration = {
  types: {
    repository: "./types",
    files: ["City", "Cuisine", "Manager", "Restaurant", "Person"]
  },
  queries: {
    repository: "./",
    files: ["Query"]
  },
  mutations: {
    repository: "./",
    files: ["Mutation"]
  }
};

// Function to read files synchronously:
function read(type: string) {
  const {repository, files} = configuration[type];
  return files.map((file: any) => readFileSync(join(__dirname, repository, `${file}.graphql`))).join("\n");
}

// Schemas/types being used in the GraphQL API:
const types = read("types");
const queries = read("queries");
const mutations = read("mutations");

// Construct the combined GraphQL schema from individual parts.
export default `#graphql
${types}
${queries}
${mutations}
`;