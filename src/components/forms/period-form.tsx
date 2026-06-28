import { createPeriod } from "@/application/actions/ops";
import { type Contract } from "@/generated/prisma/client";
import { PeriodStatus } from "@/generated/prisma/enums";
import { periodStatusLabels } from "@/domain/ops/constants";
import { Button } from "@/components/ui/button";
import { CheckboxField } from "./primitive-fields";
import { CreateDialog, SubmitButton, TextAreaField, TextField } from "./form-parts";

export function PeriodForm({ contracts }: { contracts: Contract[] }) {
  return (
    <CreateDialog title="Nuevo periodo" trigger={<Button>Nuevo periodo</Button>}>
      <form action={createPeriod} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          Contrato
          <select name="contractId" required className="h-9 rounded-md border bg-background px-3 text-sm">
            <option value="">Seleccionar</option>
            {contracts.map((contract) => (
              <option key={contract.id} value={contract.id}>
                {contract.name}
              </option>
            ))}
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="name" label="Nombre" required placeholder="Junio 2026" />
          <label className="grid gap-2 text-sm font-medium">
            Estado
            <select name="status" required className="h-9 rounded-md border bg-background px-3 text-sm">
              {Object.values(PeriodStatus).map((status) => (
                <option key={status} value={status}>
                  {periodStatusLabels[status]}
                </option>
              ))}
            </select>
          </label>
          <TextField name="startDate" label="Inicio" type="date" required />
          <TextField name="endDate" label="Termino" type="date" required />
        </div>
        <CheckboxField name="isActive" label="Marcar como periodo activo" />
        <TextAreaField name="description" label="Descripcion" />
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>
    </CreateDialog>
  );
}
