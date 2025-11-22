
import Link from 'next/link';
import { SignUpForm } from '@/components/auth/SignUpForm';
import { OAuthButtons } from '@/components/auth/OAuthButtons';

export default function SignUpPage() {
  return (
    <>
      <div className="text-center">
        <h1 className="text-2xl font-bold font-heading text-foreground">Create your Arena Pass</h1>
        <p className="text-foreground-muted mt-2">You'll use this to enter competitions and track your progress.</p>
      </div>

      <OAuthButtons />

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-surface px-2 text-foreground-muted">
            Or continue with email
          </span>
        </div>
      </div>

      <SignUpForm />

      <p className="mt-6 text-center text-sm text-foreground-muted">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </>
  );
}
