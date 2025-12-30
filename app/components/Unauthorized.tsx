'use client';

import { useRouter } from 'next/navigation';

export const Unauthorized = () => {
  const router = useRouter();

  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50'>
      <div className='w-full max-w-lg p-8 text-center'>
        <h1 className='text-6xl font-bold text-gray-300 mb-4'>404</h1>
        <p className='text-xl text-gray-700 mb-2'>Access Denied</p>
        <p className='text-gray-500 mb-8'>
          🔒 You do not have access to this page. Please sign in first.
        </p>
        <button
          onClick={() => router.push('/')}
          className='bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg transition-colors'
        >
          Go to Sign In
        </button>
      </div>
    </div>
  );
};
