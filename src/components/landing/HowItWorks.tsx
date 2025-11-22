
import { UserPlus, Link2, Gamepad2 } from 'lucide-react';

const steps = [
  {
    name: 'Create Your Account',
    description: 'Sign up for free and get your Arena Pass. This is your key to all competitions.',
    icon: UserPlus,
  },
  {
    name: 'Link Your FPL Team',
    description: 'Enter your FPL Manager ID to sync your team. We use this for live scoring and analysis.',
    icon: Link2,
  },
  {
    name: 'Enter a Battle',
    description: 'Join a free-to-enter 1v1 match or create a group tournament with your friends. Let the battles begin!',
    icon: Gamepad2,
  },
]

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Get Started</h2>
          <p className="mt-2 text-3xl font-bold font-heading tracking-tight text-foreground sm:text-4xl">
            Get in the game in minutes
          </p>
          <p className="mt-6 text-lg leading-8 text-foreground-muted">
            Joining the action is simple and straightforward. Follow these three steps to start your FPL Battles journey.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.name} className="relative flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface border border-border text-primary">
                  <step.icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground font-heading">{step.name}</h3>
                <p className="mt-4 text-base text-foreground-muted">{step.description}</p>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-border -translate-x-1/2" style={{ left: ' calc(50% + 2rem) '}} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
