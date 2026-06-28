import { createConcept } from "@/application/actions/ops";
import { type Contract } from "@/generated/prisma/client";
import { Button } from "@/components/ui/button";
import { CreateDialog, SubmitButton, TextAreaField, TextField } from "./form-parts";
import { SelectField } from "./primitive-fields";

export function ConceptForm({ contracts }: { contracts: Contract[] }) {
  return (
    <CreateDialog title="Nuevo concepto" trigger={<Button>Nuevo concepto</Button>}>
      <form action={createConcept} className="grid gap-4">
        <SelectField name="contractId" label="Contrato" required>
          <option value="">Seleccionar</option>
          {contracts.map((contract) => (
            <option key={contract.id} value={contract.id}>
              {contract.name}
            </option>
          ))}
        </SelectField>
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField name="key" label="Clave" required placeholder="produccion" />
          <TextField name="name" label="Nombre" required placeholder="Produccion" />
          <TextField name="order" label="Orden" type="number" placeholder="0" />
        </div>
        <TextField name="category" label="Categoria" placeholder="Operacional" />
        <TextAreaField name="description" label="Descripcion" />
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>
    </CreateDialog>
  );
}
