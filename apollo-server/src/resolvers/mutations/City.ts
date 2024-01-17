export default {
  createCity: (_: any, {data}: any, {prisma}) => prisma.city.create({data}),
  updateCity: (_: any, {data}: any, {prisma}) => prisma.city.update({where: {id: data.id}, data})
};