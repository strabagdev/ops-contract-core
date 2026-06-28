-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "FieldType" AS ENUM ('TEXT', 'NUMBER', 'CURRENCY', 'PERCENTAGE', 'DATE', 'BOOLEAN', 'LIST', 'LONG_TEXT');

-- CreateEnum
CREATE TYPE "PeriodStatus" AS ENUM ('OPEN', 'CLOSED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "RecordStatus" AS ENUM ('DRAFT', 'ACTIVE', 'REVIEWED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "EntityType" AS ENUM ('CONTRACT', 'PERIOD', 'CONCEPT', 'CONCEPT_FIELD', 'CONCEPT_RECORD', 'CONCEPT_RECORD_REVISION');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'operator',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Contract" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "client" TEXT,
    "description" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT,
    "updatedById" TEXT,

    CONSTRAINT "Contract_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Period" (
    "id" TEXT NOT NULL,
    "contractId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "PeriodStatus" NOT NULL DEFAULT 'OPEN',
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Period_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Concept" (
    "id" TEXT NOT NULL,
    "contractId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "category" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "settings" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Concept_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConceptField" (
    "id" TEXT NOT NULL,
    "contractId" TEXT NOT NULL,
    "conceptId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "FieldType" NOT NULL,
    "required" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "description" TEXT,
    "unit" TEXT,
    "defaultValue" JSONB,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "settings" JSONB,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConceptField_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConceptFieldOption" (
    "id" TEXT NOT NULL,
    "fieldId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConceptFieldOption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConceptRecord" (
    "id" TEXT NOT NULL,
    "contractId" TEXT NOT NULL,
    "periodId" TEXT NOT NULL,
    "conceptId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "status" "RecordStatus" NOT NULL DEFAULT 'ACTIVE',
    "occurredAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConceptRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConceptRecordValue" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "fieldId" TEXT NOT NULL,
    "value" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConceptRecordValue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConceptRecordRevision" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "contractId" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "status" "RecordStatus" NOT NULL,
    "title" TEXT NOT NULL,
    "occurredAt" TIMESTAMP(3),
    "changeNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdById" TEXT,

    CONSTRAINT "ConceptRecordRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConceptRecordValueRevision" (
    "id" TEXT NOT NULL,
    "revisionId" TEXT NOT NULL,
    "fieldId" TEXT NOT NULL,
    "value" JSONB,

    CONSTRAINT "ConceptRecordValueRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Note" (
    "id" TEXT NOT NULL,
    "contractId" TEXT NOT NULL,
    "entityType" "EntityType" NOT NULL,
    "entityId" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT,

    CONSTRAINT "Note_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Attachment" (
    "id" TEXT NOT NULL,
    "contractId" TEXT NOT NULL,
    "entityType" "EntityType" NOT NULL,
    "entityId" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "contentType" TEXT,
    "url" TEXT NOT NULL,
    "sizeBytes" INTEGER,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdById" TEXT,

    CONSTRAINT "Attachment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Contract_code_key" ON "Contract"("code");

-- CreateIndex
CREATE INDEX "Contract_active_idx" ON "Contract"("active");

-- CreateIndex
CREATE INDEX "Contract_code_idx" ON "Contract"("code");

-- CreateIndex
CREATE INDEX "Period_contractId_isActive_idx" ON "Period"("contractId", "isActive");

-- CreateIndex
CREATE INDEX "Period_contractId_status_idx" ON "Period"("contractId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "Period_contractId_name_key" ON "Period"("contractId", "name");

-- CreateIndex
CREATE INDEX "Concept_contractId_active_idx" ON "Concept"("contractId", "active");

-- CreateIndex
CREATE INDEX "Concept_contractId_category_idx" ON "Concept"("contractId", "category");

-- CreateIndex
CREATE UNIQUE INDEX "Concept_contractId_key_key" ON "Concept"("contractId", "key");

-- CreateIndex
CREATE INDEX "ConceptField_contractId_idx" ON "ConceptField"("contractId");

-- CreateIndex
CREATE INDEX "ConceptField_conceptId_active_idx" ON "ConceptField"("conceptId", "active");

-- CreateIndex
CREATE UNIQUE INDEX "ConceptField_conceptId_key_key" ON "ConceptField"("conceptId", "key");

-- CreateIndex
CREATE INDEX "ConceptFieldOption_fieldId_active_idx" ON "ConceptFieldOption"("fieldId", "active");

-- CreateIndex
CREATE UNIQUE INDEX "ConceptFieldOption_fieldId_value_key" ON "ConceptFieldOption"("fieldId", "value");

-- CreateIndex
CREATE INDEX "ConceptRecord_contractId_periodId_idx" ON "ConceptRecord"("contractId", "periodId");

-- CreateIndex
CREATE INDEX "ConceptRecord_contractId_conceptId_idx" ON "ConceptRecord"("contractId", "conceptId");

-- CreateIndex
CREATE INDEX "ConceptRecord_status_idx" ON "ConceptRecord"("status");

-- CreateIndex
CREATE INDEX "ConceptRecordValue_fieldId_idx" ON "ConceptRecordValue"("fieldId");

-- CreateIndex
CREATE UNIQUE INDEX "ConceptRecordValue_recordId_fieldId_key" ON "ConceptRecordValue"("recordId", "fieldId");

-- CreateIndex
CREATE INDEX "ConceptRecordRevision_contractId_createdAt_idx" ON "ConceptRecordRevision"("contractId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "ConceptRecordRevision_recordId_version_key" ON "ConceptRecordRevision"("recordId", "version");

-- CreateIndex
CREATE INDEX "ConceptRecordValueRevision_fieldId_idx" ON "ConceptRecordValueRevision"("fieldId");

-- CreateIndex
CREATE UNIQUE INDEX "ConceptRecordValueRevision_revisionId_fieldId_key" ON "ConceptRecordValueRevision"("revisionId", "fieldId");

-- CreateIndex
CREATE INDEX "Note_contractId_entityType_entityId_idx" ON "Note"("contractId", "entityType", "entityId");

-- CreateIndex
CREATE INDEX "Attachment_contractId_entityType_entityId_idx" ON "Attachment"("contractId", "entityType", "entityId");

-- AddForeignKey
ALTER TABLE "Contract" ADD CONSTRAINT "Contract_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contract" ADD CONSTRAINT "Contract_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Period" ADD CONSTRAINT "Period_contractId_fkey" FOREIGN KEY ("contractId") REFERENCES "Contract"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Concept" ADD CONSTRAINT "Concept_contractId_fkey" FOREIGN KEY ("contractId") REFERENCES "Contract"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptField" ADD CONSTRAINT "ConceptField_conceptId_fkey" FOREIGN KEY ("conceptId") REFERENCES "Concept"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptFieldOption" ADD CONSTRAINT "ConceptFieldOption_fieldId_fkey" FOREIGN KEY ("fieldId") REFERENCES "ConceptField"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptRecord" ADD CONSTRAINT "ConceptRecord_contractId_fkey" FOREIGN KEY ("contractId") REFERENCES "Contract"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptRecord" ADD CONSTRAINT "ConceptRecord_periodId_fkey" FOREIGN KEY ("periodId") REFERENCES "Period"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptRecord" ADD CONSTRAINT "ConceptRecord_conceptId_fkey" FOREIGN KEY ("conceptId") REFERENCES "Concept"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptRecordValue" ADD CONSTRAINT "ConceptRecordValue_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "ConceptRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptRecordValue" ADD CONSTRAINT "ConceptRecordValue_fieldId_fkey" FOREIGN KEY ("fieldId") REFERENCES "ConceptField"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptRecordRevision" ADD CONSTRAINT "ConceptRecordRevision_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "ConceptRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptRecordRevision" ADD CONSTRAINT "ConceptRecordRevision_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConceptRecordValueRevision" ADD CONSTRAINT "ConceptRecordValueRevision_revisionId_fkey" FOREIGN KEY ("revisionId") REFERENCES "ConceptRecordRevision"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Note" ADD CONSTRAINT "Note_contractId_fkey" FOREIGN KEY ("contractId") REFERENCES "Contract"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Note" ADD CONSTRAINT "Note_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attachment" ADD CONSTRAINT "Attachment_contractId_fkey" FOREIGN KEY ("contractId") REFERENCES "Contract"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attachment" ADD CONSTRAINT "Attachment_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
