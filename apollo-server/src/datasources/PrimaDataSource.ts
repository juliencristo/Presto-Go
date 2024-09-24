import { GraphQLError } from "graphql";
import DataLoader from "dataloader";

import DataSource from "./DataSource.interface";
import prisma from "../../prisma/client";

export enum DSType {
  Cuisine = "cuisine",
  Restaurant = "restaurant",
  Manager = "manager",
  City = "city",
}

class PrismaDataSource<T> implements DataSource {
  private model: any;
  private readonly entity: string;

  private loaders = {
    loadOne: new DataLoader((identifiers: number[]) => {
      return Promise.all(identifiers.map((id: number) => this.findOne(id)));
    }),
    loadMany: new DataLoader(
      (wheres: any[]) => {
        return Promise.all(wheres.map((where) => this.findMany(where)));
      },
      { cacheKeyFn: JSON.stringify },
    ),
    loadRelated: new DataLoader(
      (options: { id: number; relation: string }[]) => {
        return Promise.all(
          options.map((option) => this.findRelated(option.id, option.relation)),
        );
      },
      { cacheKeyFn: JSON.stringify },
    ),
  };

  constructor(entity: DSType) {
    this.model = prisma[entity];
    this.entity = entity.toUpperCase();
  }

  private async findOne(id: number): Promise<T> {
    console.log(
      `[${this.entity}] Retrieving the instance with idendifier: ${id}`,
    );
    try {
      return this.model.findUnique({ where: { id } });
    } catch (error) {
      console.error(error);
      const message = `[${this.entity}] Unable to retrive instance with identifier: ${id}`;
      throwError(message);
    }
  }

  async getOne(id: number): Promise<T> {
    return this.loaders.loadOne.load(id);
  }

  private async findMany(where?: any): Promise<T[]> {
    console.log(
      `[${this.entity}] Retrieving the instance(s) with where clause:`,
    );
    console.log(where || "No where clause provided");
    try {
      return this.model.findMany({ where });
    } catch (error) {
      console.error(error);
      const message = `[${this.entity}] Unable to retrive instance(s) with the where clause provided`;
      throwError(message);
    }
  }

  async getMany(where?: any): Promise<T[]> {
    return this.loaders.loadMany.load(where || {});
  }

  private async findRelated(id: number, relation: string): Promise<any> {
    console.log(
      `[${this.entity}] Retrieving the related instance(s) of ${relation} from the instance with identifier: ${id}`,
    );
    try {
      return this.model.findUnique({ where: { id } })[relation]();
      // Example: this.city.findUnique({ where: { id: 1 }}).restaurants()
    } catch (error) {
      console.error(error);
      const message = `[${this.entity}] Unable to retrive instance(s) of ${relation} from the instance with identifier: ${id}`;
      throwError(message);
    }
  }

  async getRelated(id: number, relation: string): Promise<any> {
    return this.loaders.loadRelated.load({ id, relation });
  }
}

function throwError(message: string) {
  console.error(message);
  throw new GraphQLError(message, {
    extensions: {
      code: "INTERNAL_SERVER_ERROR",
    },
  });
}

export default PrismaDataSource;
