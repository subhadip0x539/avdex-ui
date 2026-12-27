import { Dialog } from "@/components/common/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useQueryClient } from "@/providers/query-client-provider";
import { queryKey } from "@/constants/query-key.const";
import { notify } from "@/providers/toaster-provider";
import { CreateArtifactForm, type FormValues as CreateArtifactFormValues } from "./create-artifact-form";
import { useCreateArtifact } from "@/services/http/dex/artifacts/create-artifact";


export interface ContentProps {
  close?: () => void;
}

export function Content(props: ContentProps) {
  const { close } = props;

  const qc = useQueryClient();

  const { mutate: createArtifact, isPending: isCreateArtifactPending } =
    useCreateArtifact({
      onSuccess: () => {
        qc.invalidateQueries({
          predicate: (q) =>
            q.queryKey[2] === queryKey.DEX_ARTIFACTS_GET_ARTIFACTS,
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

export function CreateArtifact() {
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
        className="rounded-sm"
        onClick={() => setDialog(true)}
      >
        <Plus />
        Create Artifact
      </Button>
    </>
  );
}
