import {
  createTRPCRouter,
  protectedProcedure,
} from "@/server/api/trpc";
import { newDataSchema } from "@/schema/new-data-schema";
import { z } from "zod";
import type { inferRouterOutputs } from "@trpc/server";

export const reportRouter = createTRPCRouter({
  getReport: protectedProcedure.query(async ({ ctx }) => {
    const reports = await ctx.db.report.findMany({
      orderBy: { createdAt: "desc" },
      where: { createdBy: { id: ctx.session.user.id } },
    });

    return reports;
  }),

  create: protectedProcedure
    .input(newDataSchema)
    .mutation(async ({ ctx, input }) => {
      return ctx.db.report.create({
        data: {
          title: input.title,
          description: input.description,
          department: input.department,
          dataSubjectType: input.dataSubjectType,
          createdBy: { connect: { id: ctx.session.user.id } },
        },
      });
    }),

update: protectedProcedure
    .input(newDataSchema.extend({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.report.update({
        where: { id: input.id },
        data: {
          title: input.title,
          description: input.description,
          department: input.department,
          dataSubjectType: input.dataSubjectType,
        },
      });
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.report.delete({
        where: { id: input.id },
      });
    }),



});

export type ReportRouterOutput = inferRouterOutputs<typeof reportRouter>;