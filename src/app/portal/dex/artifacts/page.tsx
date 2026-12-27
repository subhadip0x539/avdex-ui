import { LoadingOverlay } from "@/components/common/loading-overlay";
import { ArtifactGrid } from "@/features/dex/artifacts/components/artifact-grid";
import { Header } from "@/features/dex/artifacts/components/header";
import { useQueries } from "@/features/dex/artifacts/hooks/use-queries";
import type { Ctrl } from "@/types/common";
import { useState } from "react";


export function Artifacts() {
    const [ctrl, setCtrl] = useState<Ctrl>()

    const { data: { artifacts }, isLoading } = useQueries(ctrl)

    if (isLoading) return <LoadingOverlay />

    return (
        <div className="h-full overflow-y-auto pb-4">
            <div className="sticky top-0 z-10 bg-background p-4 hidden md:block">
                <Header ctrl={ctrl} setCtrl={setCtrl} />
            </div>
            <div className="px-4">
                <ArtifactGrid data={artifacts} />
            </div>
        </div>
    );
}