
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ChevronRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background text-foreground overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background/50 z-10" />
      <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-center" />
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-br from-primary to-accent rounded-full blur-[150px] opacity-20" />
      <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-tl from-primary-dark to-accent-dark rounded-full blur-[150px] opacity-10" />

      <div className="container mx-auto px-4 z-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground-muted mb-6">
            Where FPL Managers Become Legends
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-foreground-muted mb-10">
            Challenge rivals in 1v1 battles, dominate group tournaments, and win real prizes. All synced live with your official FPL team.
          </p>
        </div>
        <div className="flex justify-center items-center gap-4">
          <Button asChild size="lg" variant="gradient" className="group">
            <Link href="/signup">
              Enter the Arena
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#how-it-works">See How It Works</Link>
          </Button>
        </div>

        <div className="mt-20 relative">
          <div className="absolute inset-x-0 top-1/2 h-px bg-border -translate-y-1/2" />
          <div className="relative max-w-4xl mx-auto bg-surface/50 backdrop-blur-md rounded-2xl border border-border p-6 shadow-2xl shadow-primary/10">
             {/* Placeholder for animated leaderboard preview */}
            <div className="h-64 flex items-center justify-center">
              <p className="text-foreground-muted">Animated leaderboard preview will be here.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
