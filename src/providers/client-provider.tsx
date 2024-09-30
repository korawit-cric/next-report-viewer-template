'use client';

import { SessionProvider } from 'next-auth/react';
import type { Session } from 'next-auth';
import { Toaster as ToastProvider } from '@/components/shadcn/ui/toaster';

type ClientProviderProps = {
  children: React.ReactNode;
  session?: Session | null; // Optional session prop
};

export const ClientProvider = ({ children, session }: ClientProviderProps) => {
  return (
    <>
      <SessionProvider session={session}>
        {children}
        <ToastProvider />
      </SessionProvider>
    </>
  );
};
