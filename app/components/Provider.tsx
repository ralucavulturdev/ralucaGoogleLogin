'use client';

import { AuthProvider } from '@/lib/AuthContext';

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return <AuthProvider>{children}</AuthProvider>;
};
