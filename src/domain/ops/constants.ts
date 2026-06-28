import { EntityType, FieldType, PeriodStatus, RecordStatus } from "@/generated/prisma/enums";

export const fieldTypeLabels: Record<FieldType, string> = {
  TEXT: "Texto",
  NUMBER: "Numero",
  CURRENCY: "Moneda",
  PERCENTAGE: "Porcentaje",
  DATE: "Fecha",
  BOOLEAN: "Booleano",
  LIST: "Lista",
  LONG_TEXT: "Texto largo",
};

export const periodStatusLabels: Record<PeriodStatus, string> = {
  OPEN: "Abierto",
  CLOSED: "Cerrado",
  ARCHIVED: "Archivado",
};

export const recordStatusLabels: Record<RecordStatus, string> = {
  DRAFT: "Borrador",
  ACTIVE: "Activo",
  REVIEWED: "Revisado",
  ARCHIVED: "Archivado",
};

export const entityTypeLabels: Record<EntityType, string> = {
  CONTRACT: "Contrato",
  PERIOD: "Periodo",
  CONCEPT: "Concepto",
  CONCEPT_FIELD: "Campo",
  CONCEPT_RECORD: "Registro",
  CONCEPT_RECORD_REVISION: "Revision",
};
