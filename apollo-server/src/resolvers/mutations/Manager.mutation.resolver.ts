import { MutationResolvers } from "../../types";

const ManagerMutation: MutationResolvers = {
  createManager: (parent, { data }, { prisma }) =>
    prisma.manager.create({ data }),
  updateManager: (parent, args, { prisma }) =>
    prisma.manager.update({ where: { id: args.id }, data: args.data }),
  deleteManager: (parent, { id }, { prisma }) =>
    prisma.manager.delete({ where: { id } })
};

export default ManagerMutation;
