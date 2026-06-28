import { deleteRecord } from "@/application/actions/ops";
import { getRecordFormData, getRecords } from "@/application/queries/ops";
import { PageHeader } from "@/components/app/page-header";
import { RecordForm } from "@/components/forms/record-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { recordStatusLabels } from "@/domain/ops/constants";

export default async function RecordsPage() {
  const [records, formData] = await Promise.all([getRecords(), getRecordFormData()]);

  return (
    <>
      <PageHeader title="Registros" description="Instancias historicas de conceptos por contrato y periodo." action={<RecordForm {...formData} />} />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Registro</TableHead>
                <TableHead>Contrato</TableHead>
                <TableHead>Concepto</TableHead>
                <TableHead>Periodo</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="w-24" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{record.title}</TableCell>
                  <TableCell>{record.contract.name}</TableCell>
                  <TableCell>{record.concept.name}</TableCell>
                  <TableCell>{record.period.name}</TableCell>
                  <TableCell>{record.revisions[0]?.version ?? 0}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{recordStatusLabels[record.status]}</Badge>
                  </TableCell>
                  <TableCell>
                    <form action={deleteRecord}>
                      <input type="hidden" name="id" value={record.id} />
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
