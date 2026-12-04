import type { Dex } from "@/types/domain";
import { Button } from "@/components/ui/button";
import { DexIcon } from "@/components/common/dex-icon";

export interface DexListProps {
    selectedId?: string;
    dexs?: Dex[];
    onClick?: (dex: Dex) => void;
}


export function DexChips(props: DexListProps) {
    const { dexs = [], onClick, selectedId } = props;

    const handleClick = (dex: Dex) => {
        onClick?.(dex);
    };

    return (
        <div className="flex gap-1 overflow-auto scrollbar-none">
            {dexs.map((e) => (
                <Button
                    key={e.id}
                    onClick={() => handleClick(e)}
                    variant={selectedId === e.id ? "default" : "secondary"}
                    className="rounded-full"
                >
                    <DexIcon color={e.color} />
                    {e.name}
                </Button>
            ))}

        </div>
    );
}
