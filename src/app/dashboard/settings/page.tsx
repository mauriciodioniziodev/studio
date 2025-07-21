import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Perfil do Usuário</CardTitle>
          <CardDescription>Gerencie suas informações pessoais e de login.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" defaultValue="Inspetor Chefe" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="chefe@empresa.com" />
            </div>
            <Button>Salvar Alterações</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Preferências</CardTitle>
          <CardDescription>Personalize o comportamento do aplicativo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="dark-mode" className="text-base">Modo Escuro</Label>
              <p className="text-sm text-muted-foreground">
                Habilite para uma interface com cores escuras.
              </p>
            </div>
            <Switch id="dark-mode" />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="notifications" className="text-base">Notificações</Label>
              <p className="text-sm text-muted-foreground">
                Receba alertas sobre inspeções pendentes.
              </p>
            </div>
            <Switch id="notifications" defaultChecked />
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Sincronização Offline</CardTitle>
          <CardDescription>Gerencie os dados salvos no dispositivo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground">
                <p>Inspeções pendentes de sincronização: <strong>0</strong></p>
                <p>Espaço usado no dispositivo: <strong>1.2 MB</strong></p>
            </div>
            <div className="flex gap-4">
                <Button variant="default">Sincronizar Agora</Button>
                <Button variant="destructive">Limpar Dados Offline</Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
