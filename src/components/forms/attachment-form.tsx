import { createAttachment } from "@/application/actions/ops";
import { EntityType } from "@/generated/prisma/enums";
import { type Contract } from "@/generated/prisma/client";
import { entityTypeLabels } from "@/domain/ops/constants";
import { Button } from "@/components/ui/button";
import { CreateDialog, SubmitButton, TextAreaField, TextField } from "./form-parts";
import { SelectField } from "./primitive-fields";

export function AttachmentForm({ contracts }: { contracts: Contract[] }) {
  return (
    <CreateDialog title="Nuevo adjunto" trigger={<Button>Nuevo adjunto</Button>}>
      <form action={createAttachment} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <SelectField name="contractId" label="Contrato" required>
            <option value="">Seleccionar</option>
            {contracts.map((contract) => (
              <option key={contract.id} value={contract.id}>
                {contract.name}
              </option>
            ))}
          </SelectField>
          <SelectField name="entityType" label="Entidad" required>
            {Object.values(EntityType).map((type) => (
              <option key={type} value={type}>
                {entityTypeLabels[type]}
              </option>
            ))}
          </SelectField>
          <TextField name="entityId" label="ID entidad" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField name="fileName" label="Archivo" required />
          <TextField name="contentType" label="Tipo MIME" placeholder="application/pdf" />
          <TextField name="sizeBytes" label="Tamano bytes" type="number" />
        </div>
        <TextField name="url" label="URL" required placeholder="https://..." />
        <TextAreaField name="description" label="Descripcion" />
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>
    </CreateDialog>
  );
}
