import { deleteNote } from "@/application/actions/ops";
import { getContracts, getNotes } from "@/application/queries/ops";
import { PageHeader } from "@/components/app/page-header";
import { NoteForm } from "@/components/forms/note-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { entityTypeLabels } from "@/domain/ops/constants";

export default async function NotesPage() {
  const [contracts, notes] = await Promise.all([getContracts(), getNotes()]);

  return (
    <>
      <PageHeader title="Notas" description="Observaciones trazables asociadas a contratos, periodos, conceptos o registros." action={<NoteForm contracts={contracts} />} />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nota</TableHead>
                <TableHead>Contrato</TableHead>
                <TableHead>Entidad</TableHead>
                <TableHead className="w-24" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {notes.map((note) => (
                <TableRow key={note.id}>
                  <TableCell className="max-w-xl">{note.body}</TableCell>
                  <TableCell>{note.contract.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{entityTypeLabels[note.entityType]}</Badge>
                    <span className="ml-2 font-mono text-xs text-muted-foreground">{note.entityId}</span>
                  </TableCell>
                  <TableCell>
                    <form action={deleteNote}>
                      <input type="hidden" name="id" value={note.id} />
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
