import { LoadingOverlay } from "@/components/common/loading-overlay";
import { ArtifactGrid } from "@/features/dex/artifacts/components/artifact-grid";
import { Header } from "@/features/dex/artifacts/components/header";
import { useQueries } from "@/features/dex/artifacts/hooks/use-queries";

export function Artifacts() {
    const { data: { artifacts }, isLoading } = useQueries()

    if (isLoading) return <LoadingOverlay />

    return (
        <div className="flex flex-col h-full">
            <div className="p-4">
                <Header />
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto pl-4 py-4 pr-2 scrollbar-gutter-stable">
                <ArtifactGrid data={artifacts} />
            </div>
        </div>
    );
}