
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { User, Users, Globe } from 'lucide-react';

interface StepProps {
  onNext: (data: { playStyle: string }) => void;
  onBack: () => void;
}

const playStyles = [
  { id: '1v1', name: 'Competitive 1v1', description: 'Go head-to-head for glory.', icon: User },
  { id: 'group', name: 'Group Battles', description: 'Compete with your friends.', icon: Users },
  { id: 'community', name: 'Community Play', description: 'Join free, public games.', icon: Globe },
];

export const PlayStyleStep = ({ onNext, onBack }: StepProps) => {
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);

  return (
    <div>
      <h1 className="text-2xl font-bold font-heading text-foreground text-center mb-2">Choose Your Play Style</h1>
      <p className="text-foreground-muted text-center mb-8">How do you want to battle? You can always change this later.</p>

      <div className="space-y-4">
        {playStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => setSelectedStyle(style.id)}
            className={cn(
              'w-full flex items-center p-4 rounded-lg border-2 transition-all',
              selectedStyle === style.id ? 'border-primary bg-primary/10' : 'border-border hover:bg-surface'
            )}
          >
            <style.icon className="w-6 h-6 mr-4 text-primary" />
            <div className="text-left">
              <p className="font-semibold text-foreground">{style.name}</p>
              <p className="text-sm text-foreground-muted">{style.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-8">
        <Button variant="outline" onClick={onBack}>Back</Button>
        <Button onClick={() => onNext({ playStyle: selectedStyle! })} disabled={!selectedStyle}>
          Continue
        </Button>
      </div>
    </div>
  );
};
