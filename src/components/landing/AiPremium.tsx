
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Sparkles } from 'lucide-react';

export const AiPremium = () => {
  return (
    <section id="premium" className="bg-surface/30 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="flex items-center text-base font-semibold leading-7 text-accent">
                <Sparkles className="w-5 h-5 mr-2" />
                Premium AI Analysis
              </h2>
              <p className="mt-2 text-3xl font-bold font-heading tracking-tight text-foreground sm:text-4xl">
                Your Unfair Advantage
              </p>
              <p className="mt-6 text-lg leading-8 text-foreground-muted">
                Upgrade to FPL Battles Premium and unlock our AI engine. Get personalized transfer suggestions, captaincy probabilities, and run battle simulations to predict outcomes before the gameweek even starts.
              </p>
              <div className="mt-8">
                <Button asChild variant="outline">
                  <Link href="/premium">Explore Premium Features</Link>
                </Button>
              </div>
            </div>
            <div className="mt-10 lg:mt-0 lg:col-span-6 flex justify-center">
              {/* Placeholder for a cool AI-related graphic */}
              <div className="w-full h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 flex items-center justify-center">
                <p className="text-foreground-muted">AI feature visualization</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
