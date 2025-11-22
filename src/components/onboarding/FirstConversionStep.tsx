
'use client';

import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

interface StepProps {
  onNext: () => void;
  onBack: () => void;
}

export const FirstConversionStep = ({ onNext, onBack }: StepProps) => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold font-heading text-foreground mb-4">You're All Set!</h1>
      <p className="text-foreground-muted mb-8">
        Your FPL team is linked and you're ready to battle. Why not start with a free match?
      </p>

      <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border mb-8">
        <h2 className="text-xl font-bold font-heading text-foreground">Your First 1v1 Battle</h2>
        <p className="text-foreground-muted mt-2 mb-4">
          We've found a random opponent for you. Entry is free for your first match!
        </p>
        <Button onClick={onNext} size="lg" variant="gradient" className="w-full group">
          Join Your First Battle
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>Back</Button>
        <Button variant="ghost" onClick={onNext}>I'll do this later</Button>
      </div>
    </div>
  );
};
