import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, AlertCircle, Eye } from "lucide-react";

const inspections = [
  { id: "INS-001", location: "Bloco A - Térreo", equipmentId: "EXT-A01", date: "2024-07-20", status: "conforme" },
  { id: "INS-002", location: "Bloco A - Térreo", equipmentId: "HID-A02", date: "2024-07-20", status: "nao_conforme" },
  { id: "INS-003", location: "Estacionamento G1", equipmentId: "EXT-G05", date: "2024-07-19", status: "observacao" },
  { id: "INS-004", location: "Bloco B - 1º Andar", equipmentId: "EXT-B03", date: "2024-07-19", status: "conforme" },
  { id: "INS-005", location: "Área da Piscina", equipmentId: "EPI-P01", date: "2024-07-18", status: "conforme" },
  { id: "INS-006", location: "Oficinas Centrais", equipmentId: "EXT-O11", date: "2024-07-18", status: "nao_conforme" },
];

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'conforme':
      return <Badge variant="default" className="bg-green-600 hover:bg-green-700"><CheckCircle className="mr-1 h-3 w-3" />Conforme</Badge>;
    case 'nao_conforme':
      return <Badge variant="destructive"><AlertCircle className="mr-1 h-3 w-3" />Não Conforme</Badge>;
    case 'observacao':
      return <Badge variant="secondary"><Eye className="mr-1 h-3 w-3" />Observação</Badge>;
    default:
      return <Badge variant="outline">Desconhecido</Badge>;
  }
};

export default function InspectionsPage() {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">Histórico de Inspeções</CardTitle>
            <CardDescription>Visualize todas as inspeções realizadas.</CardDescription>
        </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Local</TableHead>
              <TableHead>Equipamento</TableHead>
              <TableHead>Data</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inspections.map((inspection) => (
              <TableRow key={inspection.id}>
                <TableCell className="font-medium">{inspection.id}</TableCell>
                <TableCell>{inspection.location}</TableCell>
                <TableCell className="font-mono">{inspection.equipmentId}</TableCell>
                <TableCell>{new Date(inspection.date).toLocaleDateString('pt-BR')}</TableCell>
                <TableCell className="text-right">
                  <StatusBadge status={inspection.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
