import { cn } from "@/lib/utils";
import type { Dex } from "@/types/domain";
import { CreateDex } from "./create-dex";
import { DatabaseSearch } from "lucide-react";

export interface DexListProps {
  selectedId?: string;
  dexs?: Dex[];
  onClick?: (dex: Dex) => void;
}

export function DexIcon({ color }: { color: string }) {
  return (
    <DatabaseSearch style={{ color }} size={18} />
  );
}

export function DexList(props: DexListProps) {
  const { dexs = [], onClick, selectedId } = props;

  const handleClick = (dex: Dex) => {
    onClick?.(dex);
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="flex items-center gap-2 justify-between pr-2 pl-4 h-16">
        <span className="text-xs text-muted-foreground">DEXS</span>
        <CreateDex />
      </div>
      <div className="flex flex-col p-2 gap-1">
        {dexs.map((e) => (
          <div
            key={e.id}
            className={cn(
              "px-2 py-1.5 hover:bg-accent rounded-sm select-none flex items-center gap-3",
              selectedId === e.id && "bg-accent",
            )}
            onClick={() => handleClick(e)}
          >
            <DexIcon color={e.color} />
            <span className="text-sm">{e.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
