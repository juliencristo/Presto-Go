import DataLoader from "dataloader";
import { GraphQLError } from "graphql";

import DataSource from "./DataSource.interface";
import people from "../dataset/people";
import { Person } from "../dataset/types";

class PersonDataSource implements DataSource {
  private loaders = {
    loadRelated: new DataLoader(
      (options: { id: number; relation: string }[]) =>
        Promise.all(
          options.map((option: { id: number; relation: string }) =>
            this.findRelated(option.id, option.relation),
          ),
        ),
      { cacheKeyFn: JSON.stringify },
    ),
  };

  private async findOne(id: number): Promise<Person> {
    console.log("[PERSON] Retrieving the instance with identifier:", id);
    const person: Person = people.find((person: Person) => person.id === id);
    if (!person) {
      throw new GraphQLError(
        `[PERSON] Unable to retrieve the instance with identifier : ${id}`,
        {
          extensions: {
            code: "BAD_USER_INPUT",
            http: {
              status: 404,
            },
          },
        },
      );
    }
    return person;
  }

  async getOne(id: number): Promise<Person> {
    return this.findOne(id);
  }

  private async findMany(where?: any): Promise<Person[]> {
    console.log("[PERSON] Retrieving all the instances.");
    return people;
  }

  async getMany(where?: any): Promise<Person[]> {
    return this.findMany(where);
  }

  private async findRelated(id: number, relation: string): Promise<Person> {
    console.log(
      `[PERSON] Retrieving the related instance(s) of ${relation} from the instance with identifier: ${id}`,
    );
    const person: Person = people.find((person: Person) => person.id === id);
    return people.find((another: Person) => another.id === person[relation]);
  }

  async getRelated(id: number, relation: string): Promise<Person> {
    return this.loaders.loadRelated.load({ id, relation });
  }
}

export default PersonDataSource;
