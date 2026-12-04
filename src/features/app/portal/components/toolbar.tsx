import { useReferenceSelector } from "@/store/reference.slice";
import { useNavigate, useParams } from "react-router-dom";
import { DexChips } from "./dex-chips";

export function Toolbar() {
    const { dexs } = useReferenceSelector();
    const { dexId } = useParams();
    const navigate = useNavigate();


    return (
        <div className="p-4 flex items-center">
            <DexChips dexs={Object.values(dexs)} selectedId={dexId} onClick={(dex) => { navigate(`/app/portal/${dex.id}/artifacts`) }} />
        </div >
    );
}
