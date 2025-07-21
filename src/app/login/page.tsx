import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { FlameKindling } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary/10 p-3">
              <FlameKindling className="h-10 w-10 text-primary" />
            </div>
          </div>
          <CardTitle className="font-headline text-3xl text-primary">FireCheck</CardTitle>
          <CardDescription className="text-base">
            Bem-vindo! Faça login para iniciar suas inspeções.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Usuário</Label>
              <Input id="email" type="email" placeholder="inspetor@suaempresa.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input id="password" type="password" required placeholder="••••••••" />
            </div>
            <Link href="/dashboard" className="w-full" passHref>
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg" type="submit">
                Entrar
              </Button>
            </Link>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
