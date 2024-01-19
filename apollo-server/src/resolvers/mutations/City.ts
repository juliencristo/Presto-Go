import { PrismaPromise } from "@prisma/client";

export default {
  createCity: (_: any, {data}: any, {prisma}): PrismaPromise<any> => prisma.city.create({data}),
  updateCity: (_: any, {data}: any, {prisma}): PrismaPromise<any> => prisma.city.update({where: {id: data.id}, data}),
  deleteCity: (_: any, {id}: { id: number }, {prisma}): PrismaPromise<any> => prisma.city.delete({where: {id}})
};