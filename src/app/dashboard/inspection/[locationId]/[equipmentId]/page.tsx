'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Camera, Calendar, Globe, PenSquare, CheckCircle, AlertCircle, Eye, Upload } from 'lucide-react';

const inspectionFormSchema = z.object({
  equipmentType: z.string({ required_error: 'Selecione o tipo de equipamento.' }),
  inmetroSeal: z.boolean().default(false),
  hoseState: z.boolean().default(false),
  pressure: z.boolean().default(false),
  accessible: z.boolean().default(false),
  photoBefore: z.any().optional(),
  photoAfter: z.any().optional(),
  observations: z.string().optional(),
  status: z.enum(['conforme', 'nao_conforme', 'observacao'], { required_error: 'Selecione um status.' }),
});

type InspectionFormValues = z.infer<typeof inspectionFormSchema>;

export default function InspectionPage({ params }: { params: { locationId: string; equipmentId: string } }) {
  const [currentDateTime, setCurrentDateTime] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
        setCurrentDateTime(new Date().toLocaleString('pt-BR'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const form = useForm<InspectionFormValues>({
    resolver: zodResolver(inspectionFormSchema),
    defaultValues: { inmetroSeal: true, hoseState: true, pressure: true, accessible: true, observations: '' },
  });

  function onSubmit(data: InspectionFormValues) {
    console.log(data);
    toast({
      title: "Inspeção Enviada",
      description: `A inspeção para ${params.equipmentId} foi registrada com sucesso.`,
    });
  }

  const checklistItems = [
    { name: 'inmetroSeal', label: 'Selo INMETRO visível?', description: 'Verifique a presença e validade do selo.' },
    { name: 'hoseState', label: 'Mangueira/mangote em bom estado?', description: 'Inspecione por ressecamentos ou danos.' },
    { name: 'pressure', label: 'Pressão está adequada (manômetro)?', description: 'O ponteiro deve estar na faixa verde.' },
    { name: 'accessible', label: 'Localização acessível e sinalizada?', description: 'O acesso não deve estar obstruído.' },
  ] as const;

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Inspeção de Equipamento</CardTitle>
        <CardDescription>
          Equipamento: <span className="font-mono font-bold text-primary">{params.equipmentId}</span> em{' '}
          <span className="font-bold text-primary">{params.locationId.replace(/-/g, ' ')}</span>
        </CardDescription>
        <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5"><Calendar className="size-4" /><span>{currentDateTime}</span></div>
          <div className="flex items-center gap-1.5"><Globe className="size-4" /><span>GPS: -23.5505, -46.6333 (Simulado)</span></div>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField control={form.control} name="equipmentType" render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Equipamento</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="pqs">Extintor PQS</SelectItem>
                      <SelectItem value="co2">Extintor CO₂</SelectItem>
                      <SelectItem value="agua">Extintor Água</SelectItem>
                      <SelectItem value="mangueira">Mangueira de Incêndio</SelectItem>
                      <SelectItem value="epi">EPI (Equipamento de Proteção Individual)</SelectItem>
                    </SelectContent>
                  </Select><FormMessage />
                </FormItem>
              )}
            />
            <Separator />
            <div className="space-y-4">
              <h3 className="font-headline text-lg">Checklist Visual</h3>
              {checklistItems.map(item => (
                <FormField key={item.name} control={form.control} name={item.name} render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 shadow-sm">
                    <div className="space-y-0.5"><FormLabel className="text-base">{item.label}</FormLabel><FormDescription>{item.description}</FormDescription></div>
                    <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  </FormItem>
                )} />
              ))}
            </div>
            <Separator />
            <div className="space-y-4">
                <h3 className="font-headline text-lg">Documentação Fotográfica</h3>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <FormField control={form.control} name="photoBefore" render={({ field }) => (
                        <FormItem><FormLabel>Foto (Antes)</FormLabel><FormControl><Input type="file" accept="image/*" capture="environment" className="cursor-pointer" /></FormControl><FormDescription>Foto do estado atual do equipamento.</FormDescription></FormItem>
                    )} />
                    <FormField control={form.control} name="photoAfter" render={({ field }) => (
                        <FormItem><FormLabel>Foto (Depois)</FormLabel><FormControl><Input type="file" accept="image/*" capture="environment" className="cursor-pointer" /></FormControl><FormDescription>Se houver troca ou manutenção.</FormDescription></FormItem>
                    )} />
                </div>
            </div>
            <Separator />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField control={form.control} name="status" render={({ field }) => (
                  <FormItem className="space-y-3"><FormLabel className="font-headline text-lg">Parecer Final</FormLabel><FormControl>
                      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                          <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-3 has-[[data-state=checked]]:border-primary"><FormControl><RadioGroupItem value="conforme" /></FormControl><CheckCircle className="mr-2 h-5 w-5 text-green-500" /><FormLabel className="font-normal text-base">Conforme</FormLabel></FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-3 has-[[data-state=checked]]:border-destructive"><FormControl><RadioGroupItem value="nao_conforme" /></FormControl><AlertCircle className="mr-2 h-5 w-5 text-destructive" /><FormLabel className="font-normal text-base">Não Conforme</FormLabel></FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-3 has-[[data-state=checked]]:border-accent-foreground"><FormControl><RadioGroupItem value="observacao" /></FormControl><Eye className="mr-2 h-5 w-5 text-accent-foreground" /><FormLabel className="font-normal text-base">Requer Observação</FormLabel></FormItem>
                      </RadioGroup>
                  </FormControl><FormMessage /></FormItem>
              )} />
              <div className="space-y-4">
                  <FormField control={form.control} name="observations" render={({ field }) => (
                      <FormItem><FormLabel className="font-headline text-lg">Observações</FormLabel><FormControl><Textarea placeholder="Descreva qualquer problema ou ação tomada..." className="min-h-[120px]" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormItem><FormLabel className="font-headline text-lg">Assinatura do Inspetor</FormLabel><FormControl>
                      <div className="flex h-32 w-full items-center justify-center rounded-md border-2 border-dashed bg-muted/50">
                          <Button type="button" variant="outline" className="bg-background"><PenSquare className="mr-2 h-4 w-4" />Assinar Digitalmente</Button>
                      </div>
                  </FormControl></FormItem>
              </div>
            </div>
            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                <Upload className="mr-2 h-4 w-4" />
                Finalizar e Sincronizar Inspeção
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
