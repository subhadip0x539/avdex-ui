import { queryKey } from "./query-key.const";

export const endpoint = {
  [queryKey.APP_PORTAL_GET_DEXS]: "/avdex-core-api/v1/dexs",
  [queryKey.APP_PORTAL_CREATE_DEX]: "/avdex-core-api/v1/dex",

  [queryKey.APP_AUTH_GET_ME]: "/avdex-core-api/v1/auth/me",
  [queryKey.APP_AUTH_LOGIN]: "/avdex-core-api/v1/auth/login",
  [queryKey.APP_AUTH_LOGOUT]: "/avdex-core-api/v1/auth/logout",
  [queryKey.APP_AUTH_REFRESH]: "/avdex-core-api/v1/auth/refresh",

  [queryKey.DEX_ARTIFACTS_CREATE_ARTIFACTS]: "/avdex-core-api/v1/artifact",
  [queryKey.DEX_ARTIFACTS_GET_ARTIFACTS]: "/avdex-core-api/v1/artifacts",
};
