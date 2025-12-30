'use client';
import { GoogleIcon } from '@/app/components/GoogleIcon';
import { Loading } from '@/app/components/Loading';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export const SignIn = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push('/profile');
    }
  }, [session, router]);

  if (status === 'loading') {
    return <Loading />;
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50'>
      <div className='w-full flex flex-col items-center justify-center max-w-md p-8 bg-white rounded-lg shadow-md'>
        <div className='text-center mb-8 text-lg font-semibold'>
          <h1>Welcome! 😸</h1>
          <p className='mt-2'>Sign in to continue</p>
        </div>
        <button
          onClick={() => signIn('google')}
          className='flex items-center justify-center gap-3 bg-blue-500 hover:bg-blue-600  font-medium py-2 px-4 rounded-lg transition-colors '
        >
          <div className='bg-white p-2 rounded'>
            <GoogleIcon />
          </div>
          <span className='text-white'>Sign in with Google</span>
        </button>
      </div>
    </div>
  );
};
