"use client";

import { useMemo, useState } from "react";
import { createRecord } from "@/application/actions/ops";
import { RecordStatus } from "@/generated/prisma/enums";
import { type Concept, type ConceptField, type ConceptFieldOption, type Contract, type Period } from "@/generated/prisma/client";
import { fieldTypeLabels, recordStatusLabels } from "@/domain/ops/constants";
import { Button } from "@/components/ui/button";
import { CreateDialog, SubmitButton, TextAreaField, TextField } from "./form-parts";
import { SelectField } from "./primitive-fields";

type ConceptWithFields = Concept & {
  fields: (ConceptField & { options: ConceptFieldOption[] })[];
};

export function RecordForm({
  contracts,
  periods,
  concepts,
}: {
  contracts: Contract[];
  periods: Period[];
  concepts: ConceptWithFields[];
}) {
  const [selectedConceptId, setSelectedConceptId] = useState(concepts[0]?.id ?? "");
  const selectedConcept = useMemo(
    () => concepts.find((concept) => concept.id === selectedConceptId),
    [concepts, selectedConceptId],
  );

  return (
    <CreateDialog title="Nuevo registro" trigger={<Button>Nuevo registro</Button>}>
      <form action={createRecord} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <SelectField name="contractId" label="Contrato" required>
            <option value="">Seleccionar</option>
            {contracts.map((contract) => (
              <option key={contract.id} value={contract.id}>
                {contract.name}
              </option>
            ))}
          </SelectField>
          <SelectField name="periodId" label="Periodo" required>
            <option value="">Seleccionar</option>
            {periods.map((period) => (
              <option key={period.id} value={period.id}>
                {period.name}
              </option>
            ))}
          </SelectField>
          <label className="grid gap-2 text-sm font-medium">
            Concepto
            <select
              name="conceptId"
              required
              value={selectedConceptId}
              onChange={(event) => setSelectedConceptId(event.target.value)}
              className="h-9 rounded-md border bg-background px-3 text-sm"
            >
              <option value="">Seleccionar</option>
              {concepts.map((concept) => (
                <option key={concept.id} value={concept.id}>
                  {concept.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField name="title" label="Titulo" required />
          <TextField name="occurredAt" label="Fecha" type="date" />
          <SelectField name="status" label="Estado" required>
            {Object.values(RecordStatus).map((status) => (
              <option key={status} value={status}>
                {recordStatusLabels[status]}
              </option>
            ))}
          </SelectField>
        </div>
        {selectedConcept ? (
          <div className="grid gap-3 rounded-md border p-3">
            <p className="text-sm font-medium">Campos de {selectedConcept.name}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {selectedConcept.fields.map((field) => (
                <TextField
                  key={field.id}
                  name={`field_${field.id}`}
                  label={`${field.name} (${fieldTypeLabels[field.type]})`}
                  type={field.type === "DATE" ? "date" : field.type === "BOOLEAN" ? "checkbox" : "text"}
                  required={field.required}
                />
              ))}
            </div>
          </div>
        ) : null}
        <TextAreaField name="changeNote" label="Nota de revision" />
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>
    </CreateDialog>
  );
}
