'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input'; // I will create this component next
import { Label } from '@/components/ui/Label'; // I will create this component next
import { useRouter } from 'next/navigation';

export function SignUpForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Hmm—that password looks too weak.');
      return;
    }

    setIsLoading(true);
    // TODO: Firebase Auth logic
    // try {
    //   await firebase.auth().createUserWithEmailAndPassword(email, password);
    //   // TODO: Create user document in Firestore
    // } catch (err) {
    //   if (err.code === 'auth/email-already-in-use') {
    //     setError('An account with this email already exists.');
    //   } else if (err.code === 'auth/invalid-email') {
    //     setError('Double-check your email format.');
    // -    } else {
    // -      setError('Something went wrong. Please try again.');
    // -    }
    // }
    router.push('/onboarding');
    console.log('Form submitted', { email, password });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid w-full items-center gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          type="email"
          id="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>
      <div className="grid w-full items-center gap-1.5">
        <Label htmlFor="password">Password</Label>
        <Input
          type="password"
          id="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>
      {error && <p className="text-sm text-error">{error}</p>}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </Button>
    </form>
  );
}
