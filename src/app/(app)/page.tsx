import { getDashboardData } from "@/application/queries/ops";
import { PageHeader } from "@/components/app/page-header";
import { EmptyState } from "@/components/app/empty-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { recordStatusLabels } from "@/domain/ops/constants";

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <>
      <PageHeader
        title="Dashboard operacional"
        description="Vista inicial de contrato activo, periodo activo, conceptos configurados y actividad reciente."
      />
      {!data.activeContract ? (
        <EmptyState title="No hay contratos creados" description="Crea el primer contrato para comenzar a consolidar informacion operacional." />
      ) : (
        <div className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Contrato activo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">{data.activeContract.name}</p>
                <p className="text-sm text-muted-foreground">{data.activeContract.code}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Periodo activo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">{data.activePeriod?.name ?? "Sin periodo activo"}</p>
                <p className="text-sm text-muted-foreground">Cierre operacional mensual</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Conceptos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">{data.conceptCount}</p>
                <p className="text-sm text-muted-foreground">Configuraciones activas</p>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
            <Card>
              <CardHeader>
                <CardTitle>Ultimos registros</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Titulo</TableHead>
                      <TableHead>Concepto</TableHead>
                      <TableHead>Periodo</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.latestRecords.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{record.title}</TableCell>
                        <TableCell>{record.concept.name}</TableCell>
                        <TableCell>{record.period.name}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{recordStatusLabels[record.status]}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Actividad reciente</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                {data.activity.map((item) => (
                  <div key={item.id} className="rounded-md border p-3">
                    <Badge variant="outline">{item.type}</Badge>
                    <p className="mt-2 line-clamp-2 text-sm">{item.label}</p>
                  </div>
                ))}
                {data.activity.length === 0 ? <p className="text-sm text-muted-foreground">Sin actividad registrada.</p> : null}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
