
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="text-2xl font-bold font-heading text-foreground">
          FPL Battles
        </Link>
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="#features" className="text-foreground-muted hover:text-foreground transition-colors">
            Features
          </Link>
          <Link href="#premium" className="text-foreground-muted hover:text-foreground transition-colors">
            Premium
          </Link>
          <Link href="#how-it-works" className="text-foreground-muted hover:text-foreground transition-colors">
            How It Works
          </Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link href="/login" className="text-foreground-muted hover:text-foreground transition-colors">
            Log In
          </Link>
          <Button asChild>
            <Link href="/signup">Enter the Arena</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};
