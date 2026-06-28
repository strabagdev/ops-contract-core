import { deletePeriod } from "@/application/actions/ops";
import { getContracts, getPeriods } from "@/application/queries/ops";
import { PageHeader } from "@/components/app/page-header";
import { PeriodForm } from "@/components/forms/period-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { periodStatusLabels } from "@/domain/ops/constants";

export default async function PeriodsPage() {
  const [contracts, periods] = await Promise.all([getContracts(), getPeriods()]);

  return (
    <>
      <PageHeader title="Periodos" description="Ventanas de gestion mensual por contrato." action={<PeriodForm contracts={contracts} />} />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Periodo</TableHead>
                <TableHead>Contrato</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Activo</TableHead>
                <TableHead className="w-24" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {periods.map((period) => (
                <TableRow key={period.id}>
                  <TableCell className="font-medium">{period.name}</TableCell>
                  <TableCell>{period.contract.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{periodStatusLabels[period.status]}</Badge>
                  </TableCell>
                  <TableCell>{period.isActive ? "Si" : "No"}</TableCell>
                  <TableCell>
                    <form action={deletePeriod}>
                      <input type="hidden" name="id" value={period.id} />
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
