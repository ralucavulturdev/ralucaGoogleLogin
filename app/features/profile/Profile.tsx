'use client';
import { Loading } from '@/app/components/Loading';
import { TopBar } from '@/app/components/TopBar';
import { Unauthorized } from '@/app/components/Unauthorized';
import { useAuth } from '@/lib/AuthContext';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

export const Profile = () => {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return <Unauthorized />;
  }

  return (
    <>
      <TopBar userName={user?.displayName ?? 'Guest'} />
      <div className='flex min-h-screen items-center justify-center bg-gray-50'>
        <div className='w-full max-w-md p-8 bg-white rounded-lg shadow-md'>
          <div className='text-center'>
            {user?.photoURL && (
              <Image
                src={user.photoURL}
                alt={user.displayName ?? ''}
                width={96}
                height={96}
                className='w-24 h-24 rounded-full mx-auto mb-4'
              />
            )}

            <h1 className='text-2xl font-semibold text-gray-900'>
              {user?.displayName}
            </h1>
            <p className='text-gray-600 mt-1'>{user?.email}</p>
          </div>

          <button
            onClick={handleSignOut}
            className='w-full mt-8 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition-colors'
          >
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
};
