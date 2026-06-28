import { createContract } from "@/application/actions/ops";
import { Button } from "@/components/ui/button";
import { CreateDialog, SubmitButton, TextAreaField, TextField } from "./form-parts";

export function ContractForm() {
  return (
    <CreateDialog title="Nuevo contrato" trigger={<Button>Nuevo contrato</Button>}>
      <form action={createContract} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="code" label="Codigo" required placeholder="OPS-001" />
          <TextField name="name" label="Nombre" required placeholder="Contrato Mina Norte" />
        </div>
        <TextField name="client" label="Cliente" />
        <TextAreaField name="description" label="Descripcion" />
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>
    </CreateDialog>
  );
}
