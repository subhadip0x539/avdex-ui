import { QuickSearch } from "@/components/common/quick-search";
import { CreateArtifact } from "@/features/app/portal/components/create-artifact";
import type { Ctrl } from "@/types/common";
import type { Dispatch, SetStateAction } from "react";

export interface HeaderProps {
    ctrl?: Ctrl;
    setCtrl: Dispatch<SetStateAction<Ctrl | undefined>>;
}

export function Header(props: HeaderProps) {
    const { ctrl, setCtrl } = props

    return (
        <div className="flex items-center justify-between">
            <QuickSearch name="name" placeholder="Search Artifact" value={ctrl?.search?.value} onChange={(value) => {
                setCtrl(prev => ({
                    ...prev,
                    search: {
                        name: "name",
                        value,
                    }
                }))
            }} />
            <CreateArtifact />
        </div>
    )
}
