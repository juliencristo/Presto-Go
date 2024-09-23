export default {
  createCuisine: (parent, args, contextValue) =>
    contextValue.prisma.cuisine.create({ data: { label: args.label } }),
  deleteCuisine: (parent, args, contextValue) =>
    contextValue.prisma.cuisine.delete({ where: { id: args.id } }),
};
