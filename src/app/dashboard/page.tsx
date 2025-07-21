import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { MapPin, QrCode } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const locations = [
  { id: 'bloco-a', name: 'Bloco A - Térreo', equipmentCount: 5, inspected: 2, image: 'https://placehold.co/600x400.png', dataAiHint: 'office building' },
  { id: 'bloco-b', name: 'Bloco B - 1º Andar', equipmentCount: 3, inspected: 3, image: 'https://placehold.co/600x400.png', dataAiHint: 'corporate lobby' },
  { id: 'estacionamento', name: 'Estacionamento G1', equipmentCount: 8, inspected: 5, image: 'https://placehold.co/600x400.png', dataAiHint: 'parking garage' },
  { id: 'area-piscina', name: 'Área da Piscina', equipmentCount: 2, inspected: 0, image: 'https://placehold.co/600x400.png', dataAiHint: 'swimming pool' },
  { id: 'oficinas', name: 'Oficinas Centrais', equipmentCount: 12, inspected: 4, image: 'https://placehold.co/600x400.png', dataAiHint: 'workshop interior' },
  { id: 'restaurante', name: 'Restaurante Principal', equipmentCount: 4, inspected: 4, image: 'https://placehold.co/600x400.png', dataAiHint: 'restaurant kitchen' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-muted-foreground">Selecione um local para iniciar ou escaneie um QR Code.</p>
        </div>
        <Button variant="outline" className="w-full sm:w-auto">
          <QrCode className="mr-2 h-4 w-4" />
          Escanear QR Code
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {locations.map((loc) => {
          const progress = loc.equipmentCount > 0 ? (loc.inspected / loc.equipmentCount) * 100 : 0;
          return (
          <Card key={loc.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="relative h-40 w-full">
              <Image src={loc.image} alt={`Imagem do local ${loc.name}`} fill style={{objectFit: 'cover'}} data-ai-hint={loc.dataAiHint} />
            </div>
            <CardHeader>
              <CardTitle className="flex items-start gap-2 font-headline">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <span className="flex-1">{loc.name}</span>
              </CardTitle>
              <CardDescription>{loc.equipmentCount} equipamentos no local</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progresso</span>
                      <span>{loc.inspected} / {loc.equipmentCount}</span>
                  </div>
                  <Progress value={progress} aria-label={`${progress}% inspecionado`} />
              </div>
            </CardContent>
            <CardFooter>
              <Link href={`/dashboard/inspection/${loc.id}/EXT-A01`} className="w-full">
                <Button className="w-full" variant={progress === 100 ? "secondary" : "default"}>
                  {progress === 100 ? "Ver Relatório" : "Iniciar Inspeção"}
                </Button>
              </Link>
            </CardFooter>
          </Card>
          );
        })}
      </div>
    </div>
  );
}
