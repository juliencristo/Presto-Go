import { readFileSync } from 'fs';
import path from "path";

const configuration = {
    types: {
        repository: "./types",
        files: ["City", "Cuisine", "Manager", "Restaurant", "Person"]
    },
    queries: {
        repository: "./",
        files: ["Query"]
    }
};

// Function to read files synchronously:
function read(type: string) {
    const { repository, files } = configuration[type];
    return files.map((file: any) => readFileSync(path.join(__dirname, repository, `${file}.gql`))).join("\n");
}

// Schemas/types being used in the GraphQL API:
const types = read("types");
const queries = read("queries");

// Construct the combined GraphQL schema from individual parts.
export default `#graphql
${types}
${queries}
`;