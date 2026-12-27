import { queryKey } from "@/constants/query-key.const";
import { useGetArtifactsQuery } from "@/services/http/dex/artifacts/get-artifacts/handler";
import type { Ctrl } from "@/types/common";
import { sf } from "@/lib/utils";
import { useParams } from "react-router-dom";

export const useQueries = (ctrl: Ctrl = {}) => {
  const { search } = ctrl;

  const { dexId } = useParams();

  const {
    data: artifacts,
    isLoading: isGetArtifactsLoading,
    isRefetching: isGetArtifactsRefetching,
  } = useGetArtifactsQuery(
    { dexId, filters: [...sf(search)] },
    {
      queryKey: [
        queryKey.APP,
        queryKey.DEX_ARTIFACTS,
        queryKey.DEX_ARTIFACTS_GET_ARTIFACTS,
        { dexId, search },
      ],
    },
  );

  const isLoading = isGetArtifactsLoading;

  return {
    data: { artifacts },
    isLoading,
    loading: {
      isGetArtifactsLoading,
    },
    refetching: {
      isGetArtifactsRefetching,
    },
  };
};
