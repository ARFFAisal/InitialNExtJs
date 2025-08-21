'use client';
import { signIn, useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) router.push('/products');
  }, [session, router]);

  return (
    <div>
      <h1>Login</h1>
      <button onClick={() => signIn('google')}>Login with Google</button>
    </div>
  );
}
