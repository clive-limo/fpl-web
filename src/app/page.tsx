
import { Header } from '@/components/landing/Header';
import { Hero } from '@/components/landing/Hero';
import { SocialProof } from '@/components/landing/SocialProof';
import { Features } from '@/components/landing/Features';
import { AiPremium } from '@/components/landing/AiPremium';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="bg-background">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <AiPremium />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}

