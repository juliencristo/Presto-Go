# 07 - Challenge #02

## Modifications

The `deleteCity` mutation has been updated to accept a `postcode` or an `id` as argument. One of them must be provided or a `GraphQLError` will be thrown.

<details>
<summary><code>src/resolvers/mutations/City.js</code></summary>

```typescript
import { GraphQLError } from "graphql/error";
import { PrismaPromise } from "@prisma/client";

export default {
  createCity: (_: any, {data}: any, {prisma}): PrismaPromise<any> => prisma.city.create({data}),
  updateCity: (_: any, {data}: any, {prisma}): PrismaPromise<any> => prisma.city.update({where: {id: data.id}, data}),
  deleteCity: (_: any, {id, postcode}: { id: number, postcode: string }, {prisma}): PrismaPromise<any> => {
    // Check if the user provided an id or a postcode
    if (!id && !postcode) {
      throw new GraphQLError("You must provide either an id or a postcode in order to delete a city.", {
        extensions: {
          code: "BAD_USER_INPUT"
        }
      });
    }
    // Set the where condition based on the provided id or postcode
    const where = id ? {id} : {postcode};
    // Delete the city
    return prisma.city.delete({where});
  }
};
```

</details>

## Challenge

The challenge is available in the dedicated folder.

🔗 [Challenge D02](../challenges/D02.md)