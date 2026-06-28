import Link from "next/link";
import { deleteConcept } from "@/application/actions/ops";
import { getConcepts, getContracts } from "@/application/queries/ops";
import { PageHeader } from "@/components/app/page-header";
import { ConceptForm } from "@/components/forms/concept-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function ConceptsPage() {
  const [contracts, concepts] = await Promise.all([getContracts(), getConcepts()]);

  return (
    <>
      <PageHeader title="Conceptos" description="Configuraciones reutilizables que definen que informacion vive en el contrato." action={<ConceptForm contracts={contracts} />} />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Concepto</TableHead>
                <TableHead>Contrato</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Campos</TableHead>
                <TableHead className="w-48" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {concepts.map((concept) => (
                <TableRow key={concept.id}>
                  <TableCell>
                    <div className="font-medium">{concept.name}</div>
                    <div className="font-mono text-xs text-muted-foreground">{concept.key}</div>
                  </TableCell>
                  <TableCell>{concept.contract.name}</TableCell>
                  <TableCell>{concept.category ? <Badge variant="outline">{concept.category}</Badge> : "-"}</TableCell>
                  <TableCell>{concept.fields.length}</TableCell>
                  <TableCell className="flex gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/concepts/${concept.id}/fields`}>Campos</Link>
                    </Button>
                    <form action={deleteConcept}>
                      <input type="hidden" name="id" value={concept.id} />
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
