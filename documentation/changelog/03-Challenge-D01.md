# 03 - Challenge #01

## Re-organisation

The main `index.ts` file in the `src` folder contains most of the code of the application. It is not very readable, and it is not very easy to find the code we are looking for.
Two folders have been created to separate the types definitions and the resolvers : `src/schemas` and `src/resolvers`.

### Schemas

The `src/schemas` folder contains the types definitions of the application. The `src/schemas/index.ts` file exports all the types definitions of the application.
The goal is to have a single file to import all the types definitions of the application and export them all at once.

For now, we kept the previous definition of the `Person` and `Query` types. 
But we'll also create a `src/schemas/Query.graphql` file and a `src/schemas/types/Person.graphql` file to separate the types definitions. These files are not used yet, but we'll see how to use them later.

### Resolvers

The `src/resolvers` folder contains the resolvers of the application. The `src/resolvers/index.ts` file exports all the resolvers of the application.
The goal is to have a single file to import all the resolvers of the application and export them all at once.

We kept the previous definition of the `Query` resolver in the `src/resolvers/Query.ts` file.
We also created a `src/resolvers/types/Person.ts` file to separate the resolvers of the `Person` type.

The `src/resolvers` mirrors the `src/schemas` folder. For example, the `src/resolvers/types` folder contains the resolvers of the types defined in the `src/schemas/types` folder.

## Challenge

The challenge is available in the dedicated folder.

🔗 [Challenge D01](../challenges/D01.md)