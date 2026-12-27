import { useEffect } from "react";
import { useQuery } from "@/providers/query-client-provider";
import type { QueryOptions } from "@/types/query";
import type { Response, Request } from "./schema";
import { parse } from "./parser";
import { endpoint } from "@/constants/endpoint.const";
import { useHttpClient } from "@/providers/http-client-provider";
import type { HttpClient } from "@/lib/httpc";
import type { Filter, Sort } from "@/types/common";
import { operator } from "@/constants/operator.const";
import { order } from "@/constants/order.const";

export const getArtifacts = async (httpc: HttpClient, request: Request) => {
  const response = await httpc.post<Response>(
    endpoint.DEX_ARTIFACTS_GET_ARTIFACTS,
    { body: request.body },
    { auth: true },
  );

  const data = parse(response.data);

  return data;
};

export type Data = Awaited<ReturnType<typeof getArtifacts>>;

export type Params = {
  filters?: Filter[];
  dexId?: string;
};

export const payload = (params: Params): Request => {
  const { dexId, filters = [] } = params;

  if (dexId) {
    filters.push({
      field: "dex_id",
      operator: operator.EQ,
      values: [dexId],
    });
  }

  const sort: Sort = {
    by: "name",
    order: order.ASC,
  };

  return {
    body: { filters, sort },
  };
};

export const useGetArtifactsQuery = (
  params: Params,
  options: QueryOptions<Data> = {},
) => {
  const { queryKey = [], onSuccess, onError, enabled } = options;

  const httpc = useHttpClient();

  const { data, error, isLoading, isRefetching } = useQuery<Data>({
    queryKey,
    queryFn: () => getArtifacts(httpc, payload(params)),
    enabled,
    placeholderData: (prev) => prev,
  });

  useEffect(() => {
    data && onSuccess?.(data);
  }, [data, onSuccess]);

  useEffect(() => {
    error && onError?.(error);
  }, [error, onError]);

  return { data, error, isLoading, isRefetching };
};
