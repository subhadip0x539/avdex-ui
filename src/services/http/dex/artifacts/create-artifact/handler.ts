import { useMutation } from "@tanstack/react-query";
import type { MutationOptions } from "@/types/query";
import type { HttpClient } from "@/lib/httpc";
import { endpoint } from "@/constants/endpoint.const";
import type { Request, Response } from "./schema";
import { parse } from "./parser";
import { useHttpClient } from "@/providers/http-client-provider";

export const createArtifact = async (httpc: HttpClient, payload: Request) => {
  const response = await httpc.post<Response>(
    endpoint.DEX_ARTIFACTS_CREATE_ARTIFACTS,
    payload,
    {
      auth: true,
    },
  );

  const data = parse(response.data);

  return data;
};

export type Data = Awaited<ReturnType<typeof createArtifact>>;

export type Params = {
  name: string;
  image: string;
  reference: string;
  dexId: string;
  sites: { name: string; url: string }[];
  extra: Record<string, string>;
};

export const payload = (params: Params): Request => {
  const { dexId, ...rest } = params;
  return {
    body: {
      ...rest,
      dex_id: dexId,
    },
  };
};

export const useCreateArtifact = (options: MutationOptions<Data> = {}) => {
  const { onSuccess, onError } = options;

  const httpc = useHttpClient();

  const { mutate, data, error, isPending } = useMutation<Data, Error, Params>({
    mutationFn: async (params) => createArtifact(httpc, payload(params)),
    onSuccess: (data) => onSuccess?.(data),
    onError: (error) => onError?.(error),
  });

  return { mutate, data, error, isPending };
};
