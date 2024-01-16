// A schema is a collection of type definitions (hence "typeDefs") that together define the "shape" of queries that are executed against your dataset.
export default `#graphql
# Comments in GraphQL strings (such as this one) start with the hash (#) symbol.

# This "Person" type defines the queryable fields for every person in our dataset source.
type Person {
    id: Int!
    name: String!
    age: Int!
    partner: Person!
}
a
# The "Query" type is special: it lists all of the available queries that clients can execute, along with the return type for each. In this case, the "people" query returns an array of zero or more Person (defined above).
type Query {
    hello: String!
    people: [Person],
    person(id: Int!): Person
}
`;

// @TODO: Read the different files in the ./types directory and ./Query.graphql file instead of using the above string.