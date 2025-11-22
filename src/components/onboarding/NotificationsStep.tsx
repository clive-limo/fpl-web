
'use client';

import { Button } from '@/components/ui/Button';
import { Bell } from 'lucide-react';

interface StepProps {
  onNext: (data: { notificationsEnabled: boolean }) => void;
  onBack: () => void;
}

export const NotificationsStep = ({ onNext, onBack }: StepProps) => {

  const handleEnable = () => {
    // TODO: Implement actual push notification opt-in logic
    console.log('Enabling notifications');
    onNext({ notificationsEnabled: true });
  };

  const handleSkip = () => {
    onNext({ notificationsEnabled: false });
  };

  return (
    <div className="text-center">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Bell className="w-8 h-8 text-primary" />
        </div>
      </div>
      <h1 className="text-2xl font-bold font-heading text-foreground mb-2">Don't Miss a Moment</h1>
      <p className="text-foreground-muted mb-8 max-w-md mx-auto">
        Get deadline alerts, live score surges, and battle outcomes sent straight to your device.
      </p>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button onClick={handleEnable} size="lg">Enable Notifications</Button>
        <Button onClick={handleSkip} variant="ghost" size="lg">Skip for now</Button>
      </div>

       <div className="mt-8">
         <Button variant="outline" onClick={onBack}>Back</Button>
       </div>
    </div>
  );
};
