import { z } from "zod";
import { EntityType, FieldType, PeriodStatus, RecordStatus } from "@/generated/prisma/enums";

const requiredString = z.string().trim().min(1, "Campo requerido");
const optionalString = z.string().trim().optional().transform((value) => value || undefined);

export const contractSchema = z.object({
  code: requiredString,
  name: requiredString,
  client: optionalString,
  description: optionalString,
});

export const periodSchema = z.object({
  contractId: requiredString,
  name: requiredString,
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  status: z.enum(PeriodStatus),
  isActive: z.coerce.boolean().default(false),
  description: optionalString,
});

export const conceptSchema = z.object({
  contractId: requiredString,
  key: requiredString,
  name: requiredString,
  category: optionalString,
  description: optionalString,
  order: z.coerce.number().int().default(0),
});

export const conceptFieldSchema = z.object({
  contractId: requiredString,
  conceptId: requiredString,
  key: requiredString,
  name: requiredString,
  type: z.enum(FieldType),
  required: z.coerce.boolean().default(false),
  visible: z.coerce.boolean().default(true),
  order: z.coerce.number().int().default(0),
  description: optionalString,
  unit: optionalString,
  defaultValue: optionalString,
  options: optionalString,
});

export const recordSchema = z.object({
  contractId: requiredString,
  periodId: requiredString,
  conceptId: requiredString,
  title: requiredString,
  status: z.enum(RecordStatus),
  occurredAt: z.coerce.date().optional(),
  changeNote: optionalString,
});

export const noteSchema = z.object({
  contractId: requiredString,
  entityType: z.enum(EntityType),
  entityId: requiredString,
  body: requiredString,
});

export const attachmentSchema = z.object({
  contractId: requiredString,
  entityType: z.enum(EntityType),
  entityId: requiredString,
  fileName: requiredString,
  contentType: optionalString,
  url: z.string().trim().url("URL invalida"),
  sizeBytes: z.coerce.number().int().positive().optional(),
  description: optionalString,
});
