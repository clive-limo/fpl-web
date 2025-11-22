
'use client';

import { useState } from 'react';
import { WelcomeStep } from './WelcomeStep';
import { LinkFplStep } from './LinkFplStep';
import { PlayStyleStep } from './PlayStyleStep';
import { NotificationsStep } from './NotificationsStep';
import { FirstConversionStep } from './FirstConversionStep';

const steps = [
  { id: 'welcome', component: WelcomeStep },
  { id: 'link-fpl', component: LinkFplStep },
  { id: 'play-style', component: PlayStyleStep },
  { id: 'notifications', component: NotificationsStep },
  { id: 'first-conversion', component: FirstConversionStep },
];

export function MultiStepOnboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [userData, setUserData] = useState({});

  const handleNext = (data: any = {}) => {
    setUserData(prev => ({ ...prev, ...data }));
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // TODO: Mark onboarding as complete
      // router.push('/dashboard');
      console.log('Onboarding complete:', { ...userData, ...data });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentComponent = steps[currentStep].component;

  return (
    <div className="bg-surface rounded-2xl border border-border p-8 shadow-lg">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-foreground-muted">Step {currentStep + 1} of {steps.length}</span>
        </div>
        <div className="w-full bg-background rounded-full h-2.5">
          <div
            className="bg-primary h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <CurrentComponent onNext={handleNext} onBack={handleBack} />
    </div>
  );
}
