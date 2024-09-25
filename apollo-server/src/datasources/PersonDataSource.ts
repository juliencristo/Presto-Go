import DataLoader from "dataloader";
import { GraphQLError } from "graphql";

import DataSource from "./DataSource.interface";
import people, { PersonModel } from "../dataset/people";

class PersonDataSource implements DataSource<PersonModel> {
  private loaders = {
    loadRelated: new DataLoader(
      (options: { id: number; relation: string }[]) =>
        Promise.all(
          options.map((option: { id: number; relation: string }) =>
            this.findRelated(option.id, option.relation)
          )
        ),
      { cacheKeyFn: JSON.stringify }
    )
  };

  private async findOne(id: number): Promise<PersonModel> {
    console.log("[PERSON] Retrieving the instance with identifier:", id);
    const person: PersonModel = people.find(
      (person: PersonModel) => person.id === id
    );
    if (!person) {
      throw new GraphQLError(
        `[PERSON] Unable to retrieve the instance with identifier : ${id}`,
        {
          extensions: {
            code: "BAD_USER_INPUT",
            http: {
              status: 404
            }
          }
        }
      );
    }
    return person;
  }

  async getOne(id: number): Promise<PersonModel> {
    return this.findOne(id);
  }

  private async findMany(where?: any): Promise<PersonModel[]> {
    console.log("[PERSON] Retrieving all the instances.");
    return people;
  }

  async getMany(where?: any): Promise<PersonModel[]> {
    return this.findMany(where);
  }

  private async findRelated(
    id: number,
    relation: string
  ): Promise<PersonModel> {
    console.log(
      `[PERSON] Retrieving the related instance(s) of ${relation} from the instance with identifier: ${id}`
    );
    const person: PersonModel = people.find(
      (person: PersonModel) => person.id === id
    );
    return people.find(
      (another: PersonModel) => another.id === person[relation]
    );
  }

  async getRelated(id: number, relation: string): Promise<PersonModel> {
    return this.loaders.loadRelated.load({ id, relation });
  }
}

export default PersonDataSource;
