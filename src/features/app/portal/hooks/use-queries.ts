import { queryKey } from "@/constants/query-key.const";
import { useReferenceActions } from "@/store/reference.slice";
import { useGetMeQuery } from "@/services/http/app/auth/get-me/handler";
import { useUserActions } from "@/store/user.slice";
import { useGetDexQuery } from "@/services/http/app/portal/get-dexs/handler";

export const useQueries = () => {
  const { setDexs } = useReferenceActions();
  const { setMe } = useUserActions();

  const {
    data: me,
    isLoading: isGetMeLoading,
    isRefetching: isGetMeRefetching,
  } = useGetMeQuery({
    queryKey: [queryKey.APP, queryKey.APP_AUTH, queryKey.APP_AUTH_GET_ME],
    onSuccess: (data) => data && setMe(data),
  });

  const {
    data: dexs,
    isLoading: isGetDexsLoading,
    isRefetching: isGetDexsRefetching,
  } = useGetDexQuery({
    queryKey: [queryKey.APP, queryKey.APP_PORTAL, queryKey.APP_PORTAL_GET_DEXS],
    onSuccess: (data) =>
      data && setDexs(Object.fromEntries(data.map((d) => [d.id, d]))),
  });

  const isLoading = isGetMeLoading || isGetDexsLoading;

  return {
    data: { me, dexs },
    isLoading,
    loading: {
      isGetMeLoading,
      isGetDexsLoading,
    },
    refetching: {
      isGetMeRefetching,
      isGetDexsRefetching,
    },
  };
};
