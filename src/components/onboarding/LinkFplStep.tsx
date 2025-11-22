
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';

interface StepProps {
  onNext: (data: { fplManagerId: string; syncMethod: 'auto' | 'manual' }) => void;
  onBack: () => void;
}

export const LinkFplStep = ({ onNext, onBack }: StepProps) => {
  const [fplManagerId, setFplManagerId] = useState('');
  const [syncMethod, setSyncMethod] = useState<'auto' | 'manual'>('manual');
  const [error, setError] = useState<string | null>(null);

  const handleContinue = () => {
    if (!fplManagerId) {
      setError('Please enter your FPL Manager ID.');
      return;
    }
    setError(null);
    onNext({ fplManagerId, syncMethod });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold font-heading text-foreground text-center mb-2">Link Your FPL Team</h1>
      <p className="text-foreground-muted text-center mb-8">This is how we sync your points for live battles.</p>
      
      {/* For now, we will only implement the manual way */}
      <div className="space-y-4">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="fpl-id">Your FPL Manager ID</Label>
          <Input
            type="text"
            id="fpl-id"
            placeholder="e.g., 123456"
            value={fplManagerId}
            onChange={(e) => setFplManagerId(e.target.value)}
          />
           <p className="text-xs text-foreground-muted mt-1">
            You can find this in the URL of your FPL team's "My Team" page.
          </p>
        </div>
        {error && <p className="text-sm text-error">{error}</p>}
      </div>

      <div className="flex justify-between mt-8">
        <Button variant="outline" onClick={onBack}>Back</Button>
        <Button onClick={handleContinue}>Continue</Button>
      </div>
    </div>
  );
};
