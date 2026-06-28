import { deleteAttachment } from "@/application/actions/ops";
import { getAttachments, getContracts } from "@/application/queries/ops";
import { PageHeader } from "@/components/app/page-header";
import { AttachmentForm } from "@/components/forms/attachment-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { entityTypeLabels } from "@/domain/ops/constants";

export default async function AttachmentsPage() {
  const [contracts, attachments] = await Promise.all([getContracts(), getAttachments()]);

  return (
    <>
      <PageHeader title="Adjuntos" description="Referencias a evidencia operacional, contractual o financiera." action={<AttachmentForm contracts={contracts} />} />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Archivo</TableHead>
                <TableHead>Contrato</TableHead>
                <TableHead>Entidad</TableHead>
                <TableHead>URL</TableHead>
                <TableHead className="w-24" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {attachments.map((attachment) => (
                <TableRow key={attachment.id}>
                  <TableCell className="font-medium">{attachment.fileName}</TableCell>
                  <TableCell>{attachment.contract.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{entityTypeLabels[attachment.entityType]}</Badge>
                    <span className="ml-2 font-mono text-xs text-muted-foreground">{attachment.entityId}</span>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">{attachment.url}</TableCell>
                  <TableCell>
                    <form action={deleteAttachment}>
                      <input type="hidden" name="id" value={attachment.id} />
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
