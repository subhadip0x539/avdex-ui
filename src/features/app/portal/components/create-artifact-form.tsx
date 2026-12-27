import { SelectFieldControl } from "@/components/common/select-field-control";
import { TextFieldControl } from "@/components/common/text-field-control";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useReferenceSelector } from "@/store/reference.slice";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { useParams } from "@/providers/router-provider";
import z from "zod";
import { useEffect } from "react";

export const FormSchema = z.object({
    name: z.string().min(1, "Name is required"),
    image: z.string(),
    reference: z.string().min(1, "Reference URL is required"),
    dex: z.object({ code: z.string(), name: z.string() }),
    extra: z.array(
        z.object({
            key: z.string(),
            value: z.string(),
        })
    ),
});


export type FormValues = z.infer<typeof FormSchema>;

export interface CreateArtifactFormProps {
    onSubmit: (data: FormValues) => Promise<void>;
    isPending?: boolean;
    defaultValues?: Partial<FormValues>;
}

export function CreateArtifactForm(props: CreateArtifactFormProps) {
    const { onSubmit, isPending, defaultValues } = props

    const { dexId } = useParams();

    const { dexs } = useReferenceSelector()

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues,
        mode: 'onSubmit'
    });

    useEffect(() => {
        if (!dexId) return;

        const dex = Object.values(dexs).find(d => d.id === dexId);

        if (dex) {
            form.setValue("dex", {
                code: dex.id,
                name: dex.name,
            });
        }
    }, [dexId, dexs]);


    const {
        fields: extraFields,
        append: appendExtra,
        remove: removeExtra,
    } = useFieldArray({
        control: form.control,
        name: "extra",
    });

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
                    Extra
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
                            onClick={() => i === 0 ? appendExtra({ key: "", value: "" }) : removeExtra(i)}
                        >
                            {i === 0 ? <Plus /> : <Trash2 />}
                        </Button>
                    </div>
                ))}
            </div>
            <Button type="submit" className="rounded-sm mt-2">
                {isPending ? <Spinner /> : "Submit"}
            </Button>
        </form>
    );
}
