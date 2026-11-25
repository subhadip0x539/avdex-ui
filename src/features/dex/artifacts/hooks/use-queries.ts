import { queryKey } from "@/constants/query-key.const";
import { useGetArtifactsQuery } from "@/services/http/dex/artifacts/get-artifacts/handler";
import { useParams } from "react-router-dom";

export const useQueries = () => {
  const { dexId } = useParams();

  const {
    data: artifacts,
    isLoading: isGetArtifactsLoading,
    isRefetching: isGetArtifactsRefetching,
  } = useGetArtifactsQuery(
    { dexId },
    {
      queryKey: [
        queryKey.APP,
        queryKey.DEX_ARTIFACTS,
        queryKey.DEX_ARTIFACTS_GET_ARTIFACTS,
        { dexId },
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
