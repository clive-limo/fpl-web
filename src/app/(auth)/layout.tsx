
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-bold font-heading text-foreground">
            FPL Battles
          </Link>
        </div>
        <div className="bg-surface rounded-2xl border border-border p-8 shadow-lg">
          {children}
        </div>
      </div>
    </div>
  );
}
