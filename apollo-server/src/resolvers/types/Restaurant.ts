export default {
  city: ({cityId}: { cityId: number }, _: any, {prisma}) =>
    prisma.city.findUnique({
      where: {
        id: cityId
      }
    }),
  manager: ({managerId}: { managerId: number }, _: any, {prisma}) =>
    prisma.manager.findUnique({
      where: {
        id: managerId
      }
    }),
  cuisines: ({id}: { id: number }, _: any, {prisma}) =>
    prisma.restaurant.findUnique({
      where: {id}
    }).cuisines()
};
