import { Dialog } from "@/components/common/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useCreateDex } from "@/services/http/app/portal/create-dex/handler";
import { useQueryClient } from "@/providers/query-client-provider";
import { queryKey } from "@/constants/query-key.const";
import { notify } from "@/providers/toaster-provider";
import { CreateDexForm, type FormValues as CreateDexFormValues } from "./create-dex-form";


export interface ContentProps {
  close?: () => void;
}

export function Content(props: ContentProps) {
  const { close } = props;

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
  };

  return <CreateDexForm
    defaultValues={{
      name: "",
      color: { code: "", name: "" }
    }}
    onSubmit={onSubmit}
    isPending={isCreateDexPending}
  />
}

export function CreateDex() {
  const [dialog, setDialog] = useState(false);

  return (
    <>
      <Dialog
        open={dialog}
        close={() => setDialog(false)}
        title="Create Dex"
        content={({ close }) => <Content close={close} />}
      />
      <Button
        variant="ghost"
        size="icon"
        className="rounded-sm"
        onClick={() => setDialog(true)}
      >
        <Plus />
      </Button>
    </>
  );
}
