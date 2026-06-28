import { createConceptField } from "@/application/actions/ops";
import { FieldType } from "@/generated/prisma/enums";
import { fieldTypeLabels } from "@/domain/ops/constants";
import { Button } from "@/components/ui/button";
import { CreateDialog, SubmitButton, TextAreaField, TextField } from "./form-parts";
import { CheckboxField, SelectField } from "./primitive-fields";

export function ConceptFieldForm({ contractId, conceptId }: { contractId: string; conceptId: string }) {
  return (
    <CreateDialog title="Nuevo campo configurable" trigger={<Button>Nuevo campo</Button>}>
      <form action={createConceptField} className="grid gap-4">
        <input type="hidden" name="contractId" value={contractId} />
        <input type="hidden" name="conceptId" value={conceptId} />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField name="key" label="Clave" required placeholder="monto_neto" />
          <TextField name="name" label="Nombre" required placeholder="Monto neto" />
          <SelectField name="type" label="Tipo" required>
            {Object.values(FieldType).map((type) => (
              <option key={type} value={type}>
                {fieldTypeLabels[type]}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField name="order" label="Orden" type="number" placeholder="0" />
          <TextField name="unit" label="Unidad" placeholder="USD, %, m" />
          <TextField name="defaultValue" label="Valor por defecto" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <CheckboxField name="required" label="Obligatorio" />
          <CheckboxField name="visible" label="Visible" defaultChecked />
        </div>
        <TextField name="options" label="Opciones para lista" placeholder="Pendiente, Aprobado, Rechazado" />
        <TextAreaField name="description" label="Descripcion" />
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>
    </CreateDialog>
  );
}
