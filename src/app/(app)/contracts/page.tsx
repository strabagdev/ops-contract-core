import { createContract, deleteContract } from "@/application/actions/ops";
import { getContracts } from "@/application/queries/ops";
import { PageHeader } from "@/components/app/page-header";
import { ContractForm } from "@/components/forms/contract-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function ContractsPage() {
  const contracts = await getContracts();

  return (
    <>
      <PageHeader title="Contratos" description="Raiz multi-contrato de toda la informacion operacional." action={<ContractForm />} />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Codigo</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="w-24" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {contracts.map((contract) => (
                <TableRow key={contract.id}>
                  <TableCell className="font-mono text-xs">{contract.code}</TableCell>
                  <TableCell className="font-medium">{contract.name}</TableCell>
                  <TableCell>{contract.client ?? "-"}</TableCell>
                  <TableCell>
                    <Badge variant={contract.active ? "secondary" : "outline"}>{contract.active ? "Activo" : "Inactivo"}</Badge>
                  </TableCell>
                  <TableCell>
                    <form action={deleteContract}>
                      <input type="hidden" name="id" value={contract.id} />
                      <Button variant="ghost" size="sm">
                        Eliminar
                      </Button>
                    </form>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <form action={createContract} className="hidden" />
        </CardContent>
      </Card>
    </>
  );
}
