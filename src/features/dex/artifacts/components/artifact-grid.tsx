import { useState } from "react";
import { ExternalLink, ImageOff, SquarePen, Trash2 } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import type { Data } from "@/services/http/dex/artifacts/get-artifacts";
import type { Artifact } from "@/types/domain";
import { useReferenceSelector } from "@/store/reference.slice";
import { Button } from "@/components/ui/button";

export interface ArtifactGridProps {
    data?: Data
}

function ArtifactCard({ artifact, onClick }: { artifact: Artifact, onClick?: (a: Artifact) => void }) {
    const { name, image } = artifact

    const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');

    return (
        <Card className="group relative aspect-4/5 w-full gap-0 overflow-hidden rounded-lg border p-0">
            <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground">
                {status === 'failed' && <ImageOff className="size-8" />}
            </div>
            {image && status !== 'failed' ? (
                <img
                    src={image}
                    loading="lazy"
                    onLoad={() => setStatus("loaded")}
                    onError={() => setStatus("failed")}
                    className="absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.05]"
                />
            ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground">
                    <ImageOff className="size-8" />
                </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col gap-1.5">
                <CardTitle className="text-lg drop-shadow font-semibold">
                    {name}
                </CardTitle>
                <CardDescription className="flex items-center gap-1.5 justify-between">
                    <div className="flex gap-0.5 items-center">
                        <Button size="icon" className="rounded-full" variant="secondary">
                            <SquarePen />
                        </Button>
                        <Button size="icon" className="rounded-full" variant="destructive">
                            <Trash2 />
                        </Button>
                    </div>
                    <Button size="icon" className="rounded-full" variant="secondary" onClick={() => onClick?.(artifact)}>
                        <ExternalLink />
                    </Button>
                </CardDescription>
            </div>
        </Card>
    )
}

export function ArtifactGrid({ data }: ArtifactGridProps) {
    if (!data) return null

    const { dexs } = useReferenceSelector()

    return (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 2xl:grid-cols-7">
            {data.map((d) => (
                <ArtifactCard key={d.id} artifact={{ ...d, dex: dexs?.[d.dex_id] }} onClick={(artifact) => artifact.reference && window.open(artifact.reference, "_blank", "noopener,noreferrer")} />
            ))}
        </div>
    )
}