import { Dialog } from "@/components/common/dialog";
import { TextFieldControl } from "@/components/common/text-field-control";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { queryKey } from "@/constants/query-key.const";
import { useQueryClient } from "@/providers/query-client-provider";
import { notify } from "@/providers/toaster-provider";
import { useCreateArtifact } from "@/services/http/dex/artifacts/create-artifact/handler";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useParams } from "@/providers/router-provider";
import z from "zod";
import { SelectFieldControl } from "@/components/common/select-field-control";
import { useReferenceSelector } from "@/store/reference.slice";

export const FormSchema = z.object({
    name: z.string().min(1, "Name is required"),
    image: z.string(),
    reference: z.string().min(1, "Reference URL is required"),
    dex: z.object({ code: z.string(), name: z.string() }),
    sites: z.array(
        z.object({
            name: z.string(),
            url: z.string(),
        })
    ),
    extra: z.array(
        z.object({
            key: z.string(),
            value: z.string(),
        })
    ),
});


export interface ContentProps {
    close?: () => void;
}

export function Content(props: ContentProps) {
    const { close } = props;

    const { dexs } = useReferenceSelector()
    const { dexId } = useParams()
    const qc = useQueryClient();

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            name: "",
            image: "",
            reference: "",
            dex: { code: "", name: "" },
            sites: [{ name: "", url: "" }],
            extra: [{ key: "", value: "" }]
        },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "sites",
    });

    const {
        fields: extraFields,
        append: appendExtra,
        remove: removeExtra,
    } = useFieldArray({
        control: form.control,
        name: "extra",
    });

    useEffect(() => {
        if (!dexId || !dexs?.[dexId]) return;

        const { id: code, name } = dexs[dexId];

        form.setValue("dex", { code, name })
    }, [dexs, dexId])

    const { mutate: createArtifact, isPending: isCreateArtifactPending } =
        useCreateArtifact({
            onSuccess: (data) => {
                qc.invalidateQueries({
                    predicate: (q) =>
                        q.queryKey[2] === queryKey.DEX_ARTIFACTS_GET_ARTIFACTS,
                });
                notify.success(data)
                close?.();
            },
            onError: (error) => {
                console.log(error)
                notify.error(error.message);
            },
        });

    const onSubmit = async (data: z.infer<typeof FormSchema>) => {
        if (!dexId) return

        createArtifact({
            name: data.name,
            image: data.image,
            reference: data.reference,
            dexId: data.dex.code,
            sites: data.sites.filter(s => s.name),
            extra: Object.fromEntries(
                data.extra
                    .filter(e => e.key.trim())
                    .map(e => [e.key.trim(), e.value])
            ),
        });
    };

    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
        >
            <TextFieldControl control={form.control} name="name" label="Name" />
            <TextFieldControl control={form.control} name="image" label="Image URL" />
            <TextFieldControl control={form.control} name="reference" label="Reference URL" />
            <SelectFieldControl control={form.control} name="dex" label="Dex" options={Object.values(dexs).map(d => ({ code: d.id, name: d.name }))} />
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    Sites
                    <Badge variant="outline" className="rounded-sm cursor-default" onClick={() => append({ name: "", url: "" })}>
                        <Plus />
                        Add
                    </Badge>
                </div>
                {fields.map((field, i) => (
                    <div key={field.id} className="flex gap-2">
                        <TextFieldControl
                            control={form.control}
                            name={`sites.${i}.name`}
                        />
                        <TextFieldControl
                            control={form.control}
                            name={`sites.${i}.url`}
                        />
                        <Button
                            type="button"
                            size="icon"
                            variant="outline"
                            className="rounded-sm"
                            onClick={() => remove(i)}
                        >
                            <Trash2 />
                        </Button>
                    </div>
                ))}
            </div>
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    Extra
                    <Badge
                        variant="outline"
                        className="rounded-sm cursor-default"
                        onClick={() => appendExtra({ key: "", value: "" })}
                    >
                        <Plus />
                        Add
                    </Badge>
                </div>
                {extraFields.map((field, i) => (
                    <div key={field.id} className="flex gap-2">
                        <TextFieldControl
                            control={form.control}
                            name={`extra.${i}.key`}
                        />
                        <TextFieldControl
                            control={form.control}
                            name={`extra.${i}.value`}
                        />
                        <Button
                            type="button"
                            size="icon"
                            variant="outline"
                            className="rounded-sm"
                            onClick={() => removeExtra(i)}
                        >
                            <Trash2 />
                        </Button>
                    </div>
                ))}
            </div>
            <Button type="submit" className="rounded-sm">
                {isCreateArtifactPending ? <Spinner /> : "Submit"}
            </Button>
        </form>
    );
}

export function CreateArtifact() {
    const [dialog, setDialog] = useState(false);

    return (
        <>
            <Dialog
                open={dialog}
                close={() => setDialog(false)}
                title="Create Artifact"
                content={({ close }) => <Content close={close} />}
            />
            <Button variant="outline" className="rounded-sm" onClick={() => setDialog(true)}>
                <Plus />
                Create Artifact
            </Button>
        </>
    )

}