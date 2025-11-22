
import { Button } from '@/components/ui/Button';

interface StepProps {
  onNext: () => void;
  onBack: () => void;
}

export const WelcomeStep = ({ onNext }: StepProps) => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold font-heading text-foreground mb-4">Let’s build your winning edge.</h1>
      <p className="text-foreground-muted mb-8">
        Welcome to FPL Battles! The next few steps will get you set up and ready for your first competition.
      </p>
      <Button onClick={onNext} size="lg">
        Continue
      </Button>
    </div>
  );
};
