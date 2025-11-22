
import Link from 'next/link';
import { Twitter, Instagram, Facebook } from 'lucide-react';

const footerNav = [
  { name: 'Features', href: '#features' },
  { name: 'Premium', href: '#premium' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Sign Up', href: '/signup' },
];

export const Footer = () => {
  return (
    <footer className="bg-surface/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link href="/" className="text-2xl font-bold font-heading text-foreground">
              FPL Battles
            </Link>
            <p className="text-sm text-foreground-muted">
              The ultimate companion app for competitive FPL managers.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-foreground-muted hover:text-foreground">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-foreground-muted hover:text-foreground">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-foreground-muted hover:text-foreground">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-foreground">Navigation</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {footerNav.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-foreground-muted hover:text-foreground">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-foreground">Legal</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link href="/terms" className="text-sm leading-6 text-foreground-muted hover:text-foreground">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="text-sm leading-6 text-foreground-muted hover:text-foreground">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-sm text-foreground-muted xl:text-center">
            &copy; {new Date().getFullYear()} FPL Battles. All rights reserved. Not affiliated with the Premier League.
          </p>
        </div>
      </div>
    </footer>
  );
};
