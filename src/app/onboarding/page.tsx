
import { MultiStepOnboarding } from '@/components/onboarding/MultiStepOnboarding';

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <MultiStepOnboarding />
      </div>
    </div>
  );
}
