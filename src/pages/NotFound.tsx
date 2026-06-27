import { Button } from '@/components/ui/button'
import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <div className="glass-card glow-card p-12 max-w-md animate-fade-in">
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-muted-foreground">A página que você procura não existe ou foi movida.</p>
        <Button asChild className="mt-6">
          <Link to="/login"><Home className="h-4 w-4" /> Voltar ao Login</Link>
        </Button>
      </div>
    </div>
  )
}
