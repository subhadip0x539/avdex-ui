import { cn } from "@/lib/utils";
import { useReferenceSelector } from "@/store/reference.slice";
import { useNavigate, useParams } from "@/providers/router-provider";
import { DexList } from "./dex-list";
import { Banner } from "./banner";

export function Sidebar() {
  const { dexs } = useReferenceSelector();
  const { dexId } = useParams();
  const navigate = useNavigate();

  return (
    <aside className={cn("border-r min-w-64 h-full flex flex-col")}>
      <div className="h-16 flex items-center border-b px-4">
        <Banner />
      </div>
      <div className="flex flex-col flex-1">
        <DexList
          selectedId={dexId}
          dexs={Object.values(dexs)}
          onClick={(dex) =>
            navigate(`/app/portal/${dex.id}/artifacts`)
          }
        />
      </div>
    </aside>
  );
}
