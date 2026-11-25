import { z } from "zod";

export const ResponseSchema = z.object({
  message: z.string(),
});

export type Response = z.infer<typeof ResponseSchema>;

export type ParsedResponse = Response["message"];

export type Request = {
  body: {
    name: string;
    image: string;
    reference: string;
    dex_id: string;
    sites: { name: string; url: string }[];
    extra: Record<string, string>;
  };
};
