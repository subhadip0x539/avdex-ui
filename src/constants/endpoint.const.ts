import { queryKey } from "./query-key.const";

export const endpoint = {
  [queryKey.APP_PORTAL_GET_DEXS]: "/api/v1/dexs",
  [queryKey.APP_PORTAL_CREATE_DEX]: "/api/v1/dex",

  [queryKey.APP_AUTH_GET_ME]: "/api/v1/auth/me",
  [queryKey.APP_AUTH_LOGIN]: "/api/v1/auth/login",
  [queryKey.APP_AUTH_LOGOUT]: "/api/v1/auth/logout",
  [queryKey.APP_AUTH_REFRESH]: "/api/v1/auth/refresh",

  [queryKey.DEX_ARTIFACTS_CREATE_ARTIFACTS]: "/api/v1/artifact",
  [queryKey.DEX_ARTIFACTS_GET_ARTIFACTS]: "/api/v1/artifacts",
};
