import {
   createTRPCRouter,
   publicProcedure,
} from "@/server/api/trpc";
import { z } from "zod";

type LocationByIp = {
   ip: string;
   network: string;
   version: string;
   city: string;
   region: string;
   region_code: string;
   country: string;
   country_name: string;
   country_code: string;
   country_code_iso3: string;
   country_capital: string;
   country_tld: string;
   continent_code: string;
   in_eu: boolean;
   postal: string;
   latitude: number;
   longitude: number;
   timezone: string;
   utc_offset: string;
   country_calling_code: string;
   currency: string;
   currency_name: string;
   languages: string;
   country_area: number;
   country_population: number;
   asn: string;
   org: string;
};

const TrackReqSchema = z.object({
   userId: z.string(),
   label: z.string(),
   type: z.enum(['ip', 'gps']),
   latitude: z.number(),
   longitude: z.number(),
   accuracy: z.number(),
   region: z.string(),
   city: z.string(),
   ip: z.string(),
   network: z.string(),
   org: z.string(),
   asn: z.string(),
});

export const locationTrackerRouter = createTRPCRouter({
   storeLocation: publicProcedure
      .input(TrackReqSchema)
      .mutation(async ({ ctx, input }) => {
         return ctx.db.locationTracker.create({
            data: {
               ...input,
               timestamp: new Date(),
            },
         });
      }),

      getAllLocationReports: publicProcedure
      .query(async ({ ctx }) => {
         return ctx.db.locationTracker.findMany({
         orderBy: {
            timestamp: 'desc',
         },
         });
      }),

      trackLocationByIp: publicProcedure
      .query(async () => {
         const response = await fetch(`https://ipapi.co/json/`);

         if (!response.ok) {
            throw new Error('Failed to fetch data');
         }

         const data = await response.json() as LocationByIp;

         return data;
      }),
});
