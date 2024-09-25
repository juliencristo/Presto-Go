interface DataSource<T> {
  getOne: (id: number) => Promise<T>;
  getMany: (where?: any) => Promise<T[]>;
  getRelated: (id: number, relation: string) => Promise<any>;
}

export default DataSource;
