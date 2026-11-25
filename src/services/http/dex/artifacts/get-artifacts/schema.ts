import type { Filter, Sort } from "@/types/common";
import { z } from "zod";

export const ResponseSchema = z.object({
  body: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      image: z.string().optional(),
      extra: z.record(z.string(), z.string()).optional(),
      reference: z.string().optional(),
      dex_id: z.string(),
    }),
  ),
});

export type Response = z.infer<typeof ResponseSchema>;

export type ParsedResponse = Response["body"];

export type Request = {
  body: {
    filters: Filter[];
    sort: Sort;
  };
};
