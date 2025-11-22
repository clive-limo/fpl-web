
import { Swords, Trophy, Zap } from 'lucide-react';

const features = [
  {
    name: 'Head-to-Head Battles',
    description: 'Challenge any manager to a weekly 1v1 showdown. Winner takes the glory (and the pot).',
    icon: Swords,
  },
  {
    name: 'Group Tournaments',
    description: 'Create or join multi-week tournaments with your friends. Customizable scoring and knockout stages.',
    icon: Trophy,
  },
  {
    name: 'Live FPL Synced Scoring',
    description: 'No more manual point-checking. Our platform syncs live with FPL to give you real-time battle scores.',
    icon: Zap,
  },
];

export const Features = () => {
  return (
    <section id="features" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Core Competitions</h2>
          <p className="mt-2 text-3xl font-bold font-heading tracking-tight text-foreground sm:text-4xl">
            Everything you need to dominate your mates
          </p>
          <p className="mt-6 text-lg leading-8 text-foreground-muted">
            FPL is more fun when there's something on the line. We provide the arena for you to settle the score.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative flex flex-col items-center text-center p-8 bg-surface/50 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <dt className="mt-4 font-semibold text-foreground">{feature.name}</dt>
                <dd className="mt-2 leading-7 text-foreground-muted">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
