import { Manager } from "@prisma/client";

export default {
  createManager: (_, { data }, { prisma }): Promise<Manager> =>
    prisma.manager.create({ data }),
  updateManager: (_, args, { prisma }): Promise<Manager> =>
    prisma.manager.update({ where: { id: args.id }, data: args.data }),
  deleteManager: (_, { id }, { prisma }): Promise<Manager> =>
    prisma.manager.delete({ where: { id } }),
};
