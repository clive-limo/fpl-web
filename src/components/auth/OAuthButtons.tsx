
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
// You can use a library like 'lucide-react' for icons
import { Chrome } from 'lucide-react'; 

export function OAuthButtons() {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleOAuth = async (provider: 'google') => {
    setIsLoading(provider);
    // TODO: Firebase OAuth logic
    // try {
    //   const provider = new firebase.auth.GoogleAuthProvider();
    //   await firebase.auth().signInWithPopup(provider);
    //   // TODO: Create user document in Firestore if new user
    //   // router.push('/onboarding');
    // } catch (error) {
    //   console.error(error);
    // }
    console.log(`Signing in with ${provider}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(null);
  };

  return (
    <div className="space-y-4 mt-6">
      <Button
        variant="outline"
        className="w-full"
        onClick={() => handleOAuth('google')}
        disabled={!!isLoading}
      >
        {isLoading === 'google' ? (
          'Redirecting...'
        ) : (
          <>
            <Chrome className="mr-2 h-4 w-4" />
            Continue with Google
          </>
        )}
      </Button>
    </div>
  );
}
