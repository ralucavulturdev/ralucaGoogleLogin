'use client';
import { Loading } from '@/app/components/Loading';
import { TopBar } from '@/app/components/TopBar';
import { Unauthorized } from '@/app/components/Unauthorized';
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image';

export const Profile = () => {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <Loading />;
  }

  if (!session) {
    return <Unauthorized />;
  }

  return (
    <>
      <TopBar userName={session.user?.name ?? 'Guest'} />
      <div className='flex min-h-screen items-center justify-center bg-gray-50'>
        <div className='w-full max-w-md p-8 bg-white rounded-lg shadow-md'>
          <div className='text-center'>
            {session.user?.image && (
              <Image
                src={session.user.image}
                alt={session.user.name ?? ''}
                width={96}
                height={96}
                className='w-24 h-24 rounded-full mx-auto mb-4'
              />
            )}

            <h1 className='text-2xl font-semibold text-gray-900'>
              {session.user?.name}
            </h1>
            <p className='text-gray-600 mt-1'>{session.user?.email}</p>
          </div>

          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className='w-full mt-8 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition-colors'
          >
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
};
