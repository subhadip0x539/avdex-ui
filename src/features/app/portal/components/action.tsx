import { Drawer } from "@/components/common/drawer";
import { FloatingActionButton } from "@/components/common/floating-action-button";
import { Button } from "@/components/ui/button";
import type { Option } from "@/types/common";
import { useState } from "react";
import { CreateDexForm, type FormValues as CreateDexFormValues } from "./create-dex-form";
import { useQueryClient } from "@/providers/query-client-provider";
import { useCreateDex } from "@/services/http/app/portal/create-dex";
import { queryKey } from "@/constants/query-key.const";
import { notify } from "@/providers/toaster-provider";
import { useCreateArtifact } from "@/services/http/dex/artifacts/create-artifact";
import { CreateArtifactForm, type FormValues as CreateArtifactFormValues } from "./create-artifact-form";


export interface ContentProps {
    close?: () => void;
}

const options: Option[] = [
    { code: "createDex", name: "Create Dex" },
    { code: "createArtifact", name: "Create Artifact" },
]

function CreateArtifactContent(props: ContentProps) {
    const { close } = props

    const qc = useQueryClient();

    const { mutate: createArtifact, isPending: isCreateArtifactPending } =
        useCreateArtifact({
            onSuccess: () => {
                qc.invalidateQueries({
                    predicate: (q) =>
                        q.queryKey[2] === queryKey.APP_PORTAL_GET_DEXS,
                });
                close?.();
            },
            onError: (error) => {
                notify.error(error.message);
            },
        });

    const onSubmit = async (data: CreateArtifactFormValues) => {
        createArtifact({
            name: data.name,
            image: data.image,
            reference: data.reference,
            dexId: data.dex.code,
            extra: Object.fromEntries(
                data.extra
                    .filter(e => e.key.trim())
                    .map(e => [e.key.trim(), e.value])
            ),
        });
    };
    return <CreateArtifactForm
        defaultValues={{
            name: "",
            image: "",
            reference: "",
            dex: { code: "", name: "" },
            extra: [{ key: "", value: "" }]
        }}
        onSubmit={onSubmit}
        isPending={isCreateArtifactPending}
    />
}

function CreateDexContent(props: ContentProps) {
    const { close } = props

    const qc = useQueryClient();

    const { mutate: createDex, isPending: isCreateDexPending } =
        useCreateDex({
            onSuccess: () => {
                qc.invalidateQueries({
                    predicate: (q) =>
                        q.queryKey[2] === queryKey.APP_PORTAL_GET_DEXS,
                });
                close?.();
            },
            onError: (error) => {
                notify.error(error.message);
            },
        });

    const onSubmit = async (data: CreateDexFormValues) => {
        createDex({
            name: data.name,
            color: data.color.code,
        });
    }

    return <CreateDexForm
        defaultValues={{
            name: "",
            color: { code: "", name: "" }
        }}
        onSubmit={onSubmit}
        isPending={isCreateDexPending}
    />
}

const contents: Record<string, (props: ContentProps) => React.ReactNode> = {
    createDex: (props) => <CreateDexContent {...props} />,
    createArtifact: (props) => <CreateArtifactContent {...props} />
};

export function Content(props: ContentProps) {
    const { close } = props

    const [selectedAction, setSelectedAction] = useState("createDex")

    return <div className="flex flex-col overflow-y-auto">
        <div className="sticky top-0 z-10 bg-card flex gap-1 p-4">
            {options.map(o => (<Button
                key={o.code}
                className="rounded-full"
                variant={o.code === selectedAction ? "default" : "secondary"}
                onClick={() => setSelectedAction(o.code)}
            >
                {o.name}
            </Button>))}
        </div>
        <div className="px-4">
            {contents[selectedAction]?.(props)}
        </div>
        <div className="sticky bottom-0 z-10 bg-card p-4">
            <Button variant="destructive" onClick={() => close?.()} className="rounded-sm w-full">
                Close
            </Button>
        </div>
    </div >
}

export function Action() {
    const [open, setOpen] = useState<boolean>(false)

    return <div>
        <Drawer open={open} close={() => setOpen(false)} content={({ close }) => <Content close={close} />} />
        <div className="block md:hidden">
            <FloatingActionButton onClick={() => { setOpen(true) }} />
        </div>
    </div>
}