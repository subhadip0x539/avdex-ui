import { SelectFieldControl } from "@/components/common/select-field-control";
import { TextFieldControl } from "@/components/common/text-field-control";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { Option } from "@/types/common";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

export const colors: Option[] = [
    { code: "#F44336", name: "Red" },
    { code: "#E91E63", name: "Pink" },
    { code: "#9C27B0", name: "Purple" },
    { code: "#673AB7", name: "Deep Purple" },
    { code: "#3F51B5", name: "Indigo" },
    { code: "#2196F3", name: "Blue" },
    { code: "#03A9F4", name: "Light Blue" },
    { code: "#00BCD4", name: "Cyan" },
];

export const FormSchema = z.object({
    name: z.string().min(1, "Name is required"),
    color: z.object({ code: z.string(), name: z.string() }),
});

export type FormValues = z.infer<typeof FormSchema>;

export interface CreateDexFormProps {
    onSubmit: (data: FormValues) => Promise<void>;
    isPending?: boolean;
    defaultValues?: Partial<FormValues>;
}

export function CreateDexForm(props: CreateDexFormProps) {
    const { onSubmit, isPending, defaultValues } = props

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues,
        mode: 'onSubmit'
    });

    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
        >
            <TextFieldControl control={form.control} name="name" label="Name" />
            <SelectFieldControl
                control={form.control}
                name="color"
                label="Color"
                options={colors}
            />
            <Button type="submit" className="rounded-sm mt-2">
                {isPending ? <Spinner /> : "Submit"}
            </Button>
        </form>
    );
}