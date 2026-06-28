import { getPrisma } from "@/infrastructure/db/prisma";

export async function getDashboardData() {
  const prisma = getPrisma();
  const activeContract = await prisma.contract.findFirst({
    where: { active: true },
    orderBy: { createdAt: "asc" },
    include: {
      periods: {
        where: { isActive: true },
        take: 1,
      },
    },
  });

  const contractId = activeContract?.id;
  const [conceptCount, latestRecords, recentNotes, recentAttachments] = await Promise.all([
    contractId
      ? prisma.concept.count({ where: { contractId, active: true } })
      : Promise.resolve(0),
    contractId
      ? prisma.conceptRecord.findMany({
          where: { contractId },
          orderBy: { createdAt: "desc" },
          take: 5,
          include: { concept: true, period: true },
        })
      : Promise.resolve([]),
    contractId
      ? prisma.note.findMany({ where: { contractId }, orderBy: { createdAt: "desc" }, take: 5 })
      : Promise.resolve([]),
    contractId
      ? prisma.attachment.findMany({ where: { contractId }, orderBy: { createdAt: "desc" }, take: 5 })
      : Promise.resolve([]),
  ]);

  return {
    activeContract,
    activePeriod: activeContract?.periods[0],
    conceptCount,
    latestRecords,
    activity: [
      ...recentNotes.map((note) => ({ id: note.id, type: "Nota", label: note.body, at: note.createdAt })),
      ...recentAttachments.map((attachment) => ({
        id: attachment.id,
        type: "Adjunto",
        label: attachment.fileName,
        at: attachment.createdAt,
      })),
    ]
      .sort((a, b) => b.at.getTime() - a.at.getTime())
      .slice(0, 6),
  };
}

export async function getContracts() {
  return getPrisma().contract.findMany({ orderBy: [{ active: "desc" }, { name: "asc" }] });
}

export async function getPeriods() {
  return getPrisma().period.findMany({
    orderBy: [{ startDate: "desc" }],
    include: { contract: true },
  });
}

export async function getConcepts() {
  return getPrisma().concept.findMany({
    orderBy: [{ order: "asc" }, { name: "asc" }],
    include: { contract: true, fields: { orderBy: { order: "asc" } } },
  });
}

export async function getConceptWithFields(conceptId: string) {
  return getPrisma().concept.findUnique({
    where: { id: conceptId },
    include: {
      contract: true,
      fields: {
        orderBy: { order: "asc" },
        include: { options: { orderBy: { order: "asc" } } },
      },
    },
  });
}

export async function getRecords() {
  return getPrisma().conceptRecord.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      contract: true,
      period: true,
      concept: { include: { fields: { orderBy: { order: "asc" } } } },
      values: { include: { field: true } },
      revisions: { orderBy: { version: "desc" }, take: 1 },
    },
  });
}

export async function getRecordFormData() {
  const prisma = getPrisma();
  const [contracts, periods, concepts] = await Promise.all([
    prisma.contract.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
    prisma.period.findMany({ where: { status: "OPEN" }, orderBy: { startDate: "desc" } }),
    prisma.concept.findMany({
      where: { active: true },
      orderBy: [{ order: "asc" }, { name: "asc" }],
      include: { fields: { where: { active: true }, orderBy: { order: "asc" }, include: { options: true } } },
    }),
  ]);

  return { contracts, periods, concepts };
}

export async function getNotes() {
  return getPrisma().note.findMany({
    orderBy: { createdAt: "desc" },
    include: { contract: true },
  });
}

export async function getAttachments() {
  return getPrisma().attachment.findMany({
    orderBy: { createdAt: "desc" },
    include: { contract: true },
  });
}
