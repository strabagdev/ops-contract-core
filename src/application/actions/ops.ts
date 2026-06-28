"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@/generated/prisma/client";
import { FieldType } from "@/generated/prisma/enums";
import {
  attachmentSchema,
  conceptFieldSchema,
  conceptSchema,
  contractSchema,
  noteSchema,
  periodSchema,
  recordSchema,
} from "@/domain/ops/schemas";
import { getPrisma } from "@/infrastructure/db/prisma";

function readForm(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

function jsonValue(value?: string) {
  if (!value) return undefined;

  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function fieldValue(type: FieldType, raw: FormDataEntryValue | null) {
  if (raw === null || raw === "") return Prisma.JsonNull;
  const value = String(raw);

  if (type === "NUMBER" || type === "CURRENCY" || type === "PERCENTAGE") {
    return Number(value);
  }

  if (type === "BOOLEAN") {
    return value === "on" || value === "true";
  }

  return value;
}

export async function createContract(formData: FormData) {
  const data = contractSchema.parse(readForm(formData));
  await getPrisma().contract.create({ data });
  revalidatePath("/");
  revalidatePath("/contracts");
}

export async function deleteContract(formData: FormData) {
  const id = String(formData.get("id"));
  await getPrisma().contract.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/contracts");
}

export async function createPeriod(formData: FormData) {
  const data = periodSchema.parse({
    ...readForm(formData),
    isActive: formData.get("isActive") === "on",
  });

  const prisma = getPrisma();
  await prisma.$transaction(async (tx) => {
    if (data.isActive) {
      await tx.period.updateMany({
        where: { contractId: data.contractId },
        data: { isActive: false },
      });
    }

    await tx.period.create({ data });
  });

  revalidatePath("/");
  revalidatePath("/periods");
}

export async function deletePeriod(formData: FormData) {
  const id = String(formData.get("id"));
  await getPrisma().period.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/periods");
}

export async function createConcept(formData: FormData) {
  const data = conceptSchema.parse(readForm(formData));
  await getPrisma().concept.create({ data });
  revalidatePath("/");
  revalidatePath("/concepts");
}

export async function deleteConcept(formData: FormData) {
  const id = String(formData.get("id"));
  await getPrisma().concept.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/concepts");
}

export async function createConceptField(formData: FormData) {
  const parsed = conceptFieldSchema.parse({
    ...readForm(formData),
    required: formData.get("required") === "on",
    visible: formData.get("visible") !== null,
  });
  const { options, defaultValue, ...data } = parsed;

  await getPrisma().conceptField.create({
    data: {
      ...data,
      defaultValue: jsonValue(defaultValue),
      options:
        data.type === "LIST" && options
          ? {
              create: options.split(",").map((item, index) => {
                const label = item.trim();
                return { label, value: label.toLowerCase().replaceAll(" ", "_"), order: index };
              }),
            }
          : undefined,
    },
  });

  revalidatePath(`/concepts/${data.conceptId}/fields`);
  revalidatePath("/concepts");
}

export async function deleteConceptField(formData: FormData) {
  const id = String(formData.get("id"));
  const conceptId = String(formData.get("conceptId"));
  await getPrisma().conceptField.delete({ where: { id } });
  revalidatePath(`/concepts/${conceptId}/fields`);
}

export async function createRecord(formData: FormData) {
  const data = recordSchema.parse(readForm(formData));
  const prisma = getPrisma();
  const fields = await prisma.conceptField.findMany({
    where: { conceptId: data.conceptId, active: true },
    orderBy: { order: "asc" },
  });

  await prisma.$transaction(async (tx) => {
    const record = await tx.conceptRecord.create({
      data: {
        contractId: data.contractId,
        periodId: data.periodId,
        conceptId: data.conceptId,
        title: data.title,
        status: data.status,
        occurredAt: data.occurredAt,
        values: {
          create: fields.map((field) => ({
            field: { connect: { id: field.id } },
            value: fieldValue(field.type, formData.get(`field_${field.id}`)),
          })),
        },
      },
    });

    await tx.conceptRecordRevision.create({
      data: {
        recordId: record.id,
        contractId: data.contractId,
        version: 1,
        title: data.title,
        status: data.status,
        occurredAt: data.occurredAt,
        changeNote: data.changeNote,
        values: {
          create: fields.map((field) => ({
            fieldId: field.id,
            value: fieldValue(field.type, formData.get(`field_${field.id}`)),
          })),
        },
      },
    });
  });

  revalidatePath("/");
  revalidatePath("/records");
}

export async function deleteRecord(formData: FormData) {
  const id = String(formData.get("id"));
  await getPrisma().conceptRecord.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/records");
}

export async function createNote(formData: FormData) {
  const data = noteSchema.parse(readForm(formData));
  await getPrisma().note.create({ data });
  revalidatePath("/");
  revalidatePath("/notes");
}

export async function deleteNote(formData: FormData) {
  const id = String(formData.get("id"));
  await getPrisma().note.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/notes");
}

export async function createAttachment(formData: FormData) {
  const data = attachmentSchema.parse(readForm(formData));
  await getPrisma().attachment.create({ data });
  revalidatePath("/attachments");
}

export async function deleteAttachment(formData: FormData) {
  const id = String(formData.get("id"));
  await getPrisma().attachment.delete({ where: { id } });
  revalidatePath("/attachments");
}
