import { type RouteObject } from "react-router-dom";
import { AppLayout } from "@/app/layout";
import { Error } from "@/app/error";
import { PortalLayout } from "@/app/portal/layout";
import { LoginLayout } from "@/app/login/layout";
import { DexLayout } from "@/app/portal/dex/layout";

export const routes: RouteObject[] = [
  {
    path: "app",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "login",
        element: <LoginLayout />,
        children: [
          {
            path: "",
            async lazy() {
              const { Login } = await import("@/app/login/page");
              return { Component: Login };
            },
          },
        ],
      },
      {
        path: "portal",
        element: <PortalLayout />,
        children: [
          {
            path: ":dexId",
            element: <DexLayout />,
            children: [
              {
                path: "artifacts",
                async lazy() {
                  const { Artifacts } =
                    await import("@/app/portal/dex/artifacts/page");
                  return { Component: Artifacts };
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Error />,
  },
];
