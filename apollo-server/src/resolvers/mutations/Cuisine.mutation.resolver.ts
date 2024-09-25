import { MutationResolvers } from "../../types";

const CuisineMutation: MutationResolvers = {
  createCuisine: (parent, args, context) =>
    context.prisma.cuisine.create({ data: { label: args.label } }),
  deleteCuisine: (parent, args, context) =>
    context.prisma.cuisine.delete({ where: { id: args.id } })
};

export default CuisineMutation;
