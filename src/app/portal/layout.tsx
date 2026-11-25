import { Sidebar } from "@/features/app/portal/components/sidebar";
import { Outlet } from "react-router-dom";
import { useQueries } from "@/features/app/portal/hooks/use-queries";
import { useCleanup } from "@/features/app/portal/hooks/use-cleanup";
import { LoadingOverlay } from "@/components/common/loading-overlay";
import { Appbar } from "@/features/app/portal/components/appbar";

export function PortalLayout() {
  const { isLoading } = useQueries();

  useCleanup();

  if (isLoading) return <LoadingOverlay />;

  return (
    <div className="h-screen flex overflow-hidden">
      <div className="hidden md:flex">
        <Sidebar />
      </div>
      <div className="flex flex-1 flex-col min-w-0 min-h-0">
        <Appbar />
        <main className="flex-1 min-h-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
