# 13 - Data sources

> [Fetching data](https://www.apollographql.com/docs/apollo-server/data/fetching-data/)

## 1. Creating a data source for the Person entity

## 1.1. Creating the data source class

We'll create a `PersonDataSource` class that will be used to get our data for the `Person` entity. We'll implement it in the `src/datasources/PersonDataSource.ts` file.

<details>
<summary><code>src/datasources/PersonDataSource.ts</code></summary>

```typescript
import { GraphQLError } from "graphql/error";

import people from "../dataset/people";
import { Person } from "../dataset/types";

class PersonDataSource {

  // Define a function "getPerson" which takes an id parameter.
  getPerson(id: number): Person {

    // Log the id of the person that's being fetched.
    console.log("[PERSON] Retrieving the instance with identifier:: ", id);

    // Person object which matches the passed id.
    const person = people.find((person) => person.id === id);

    // If no person with the given id was found, the GraphQLError object will be thrown.
    if (!person) {
      throw new GraphQLError(`[PERSON] Unable to retrieve instance with identifier: ${id}`, {
        extensions: {
          code: "BAD_USER_INPUT",
          http: {
            status: 404
          }
        }
      });
    }

    // If the person is found, the person object will be returned.
    return person;
  }

  // Define a function "getPeople" .
  getPeople(): Person[] {

    // Log the action of fetching all people instances.
    console.log("[PERSON] Retrieving all the instances.");

    // Return the "people" array.
    return people;
  }
}


export default PersonDataSource;
```

</details>

The data source is pretty similar to the `PrismaDataSource` class, except that we don't use Prisma to get the data, but we use the `people` array from the `dataset` folder.

We'll use this data source to illustrate a lack of optimization while retrieving nested data.

## 1.2. Using the data source

We'll add the data source in the `src/index.ts` file and use it in the resolvers.

<details>
<summary><code>src/resolvers/Query.ts</code></summary>

```typescript
import { Person } from "../dataset/types";

export default {
  hello: (): string => "Hello world!",
  people: (_: any, __: any, { sources: { person }}): Person[] => person.getPeople(),
  person: (_: any, {id}: { id: number }, { sources: { person }}): Person => person.getPerson(id),
  // (...)
};
```

</details>

We also have to add the data source to the resolver for the `Person` entity in the `src/resolvers/types/Person.ts` file.

## 1.3. Retrieving nested data and analyzing the logs

We'll use the `people` query to retrieve a person and its related data. We'll use the following query:

```graphql
query Query {
  people {
    name
    partner {
      name
      partner {
        name
        partner {
          name
          partner {
            name
            partner {
              name
            }
          }
        }
      }
    }
  }
}
```

We get, as expected, the following results:

```json
{
  "data": {
    "people": [
      {
        "name": "John Doe",
        "partner": {
          "name": "Jane Doe",
          "partner": {
            "name": "John Doe",
            "partner": {
              "name": "Jane Doe",
              "partner": {
                "name": "John Doe",
                "partner": {
                  "name": "Jane Doe"
                }
              }
            }
          }
        }
      },
      {
        "name": "Jane Doe",
        "partner": {
          "name": "John Doe",
          "partner": {
            "name": "Jane Doe",
            "partner": {
              "name": "John Doe",
              "partner": {
                "name": "Jane Doe",
                "partner": {
                  "name": "John Doe"
                }
              }
            }
          }
        }
      }
    ]
  }
}
```

Alas, if we look at the logs, we notice a lot of duplicate calls to the `getPerson` method:

```bash
prestoql-apollo-server-1  | [PERSON] Retrieving all the instances.
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  2
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  1
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  2
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  1
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  2
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  1
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  2
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  1
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  2
prestoql-apollo-server-1  | [PERSON] Retrieving the instance with identifier::  1
```

The problem here is that we will call the `getPerson` method for each nested level. This is not optimal, as we could batch and cache the calls to the `getPerson` method to get all the data in one call and not repeat it with the same arguments. Here, it's not a big issue since our data source is just an array, but it could be a problem if we were using a database or an API, as it would be a lot of unnecessary calls.

---

In the next section, we'll see how to use a data loader to batch and cache the calls.

