import { notFound } from "next/navigation";
import { deleteConceptField } from "@/application/actions/ops";
import { getConceptWithFields } from "@/application/queries/ops";
import { PageHeader } from "@/components/app/page-header";
import { ConceptFieldForm } from "@/components/forms/concept-field-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { fieldTypeLabels } from "@/domain/ops/constants";

export default async function ConceptFieldsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const concept = await getConceptWithFields(id);

  if (!concept) notFound();

  return (
    <>
      <PageHeader
        title={`Campos de ${concept.name}`}
        description={`Contrato: ${concept.contract.name}. Cada campo configura la estructura de datos sin alterar el modelo base.`}
        action={<ConceptFieldForm contractId={concept.contractId} conceptId={concept.id} />}
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campo</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Unidad</TableHead>
                <TableHead>Reglas</TableHead>
                <TableHead>Opciones</TableHead>
                <TableHead className="w-24" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {concept.fields.map((field) => (
                <TableRow key={field.id}>
                  <TableCell>
                    <div className="font-medium">{field.name}</div>
                    <div className="font-mono text-xs text-muted-foreground">{field.key}</div>
                  </TableCell>
                  <TableCell>{fieldTypeLabels[field.type]}</TableCell>
                  <TableCell>{field.unit ?? "-"}</TableCell>
                  <TableCell className="space-x-1">
                    {field.required ? <Badge>Obligatorio</Badge> : null}
                    {field.visible ? <Badge variant="outline">Visible</Badge> : <Badge variant="secondary">Oculto</Badge>}
                  </TableCell>
                  <TableCell>{field.options.map((option) => option.label).join(", ") || "-"}</TableCell>
                  <TableCell>
                    <form action={deleteConceptField}>
                      <input type="hidden" name="id" value={field.id} />
                      <input type="hidden" name="conceptId" value={concept.id} />
                      <Button variant="ghost" size="sm">
                        Eliminar
                      </Button>
                    </form>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
