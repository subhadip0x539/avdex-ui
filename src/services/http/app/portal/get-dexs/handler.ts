import { useEffect } from "react";
import { useQuery } from "@/providers/query-client-provider";
import type { QueryOptions } from "@/types/query";
import type { Response, Request } from "./schema";
import { parse } from "./parser";
import { endpoint } from "@/constants/endpoint.const";
import { useHttpClient } from "@/providers/http-client-provider";
import type { HttpClient } from "@/lib/httpc";
import type { Filter, Sort } from "@/types/common";
import { order } from "@/constants/order.const";

export const getDex = async (httpc: HttpClient, request: Request) => {
  const response = await httpc.post<Response>(
    endpoint.APP_PORTAL_GET_DEXS,
    { body: request.body },
    { auth: true },
  );
  const data = parse(response.data);

  return data;
};

export type Data = Awaited<ReturnType<typeof getDex>>;

export const payload = (): Request => {
  const filters: Filter[] = [];

  const sort: Sort = {
    by: "name",
    order: order.ASC,
  };

  return {
    body: { filters, sort },
  };
};

export const useGetDexQuery = (options: QueryOptions<Data> = {}) => {
  const { queryKey = [], onSuccess, onError, enabled } = options;

  const httpc = useHttpClient();

  const { data, error, isLoading, isRefetching } = useQuery<Data>({
    queryKey,
    queryFn: () => getDex(httpc, payload()),
    enabled,
  });

  useEffect(() => {
    data && onSuccess?.(data);
  }, [data, onSuccess]);

  useEffect(() => {
    error && onError?.(error);
  }, [error, onError]);

  return { data, error, isLoading, isRefetching };
};
