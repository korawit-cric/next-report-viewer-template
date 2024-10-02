import React from 'react';
import { Header } from '@/components/navigation/header';
import { SideBar } from '@/components/navigation/sidebar';

type ProtectedLayoutProps = {
  // ...
  children: React.ReactNode;
};

const ProtectedLayout = ({ children }: ProtectedLayoutProps): JSX.Element => {
  return (
    <div className='flex min-h-screen w-full flex-col'>
      <div className='flex flex-col flex-1 bg-background overflow-auto'>
        <Header />
        <main className='flex flex-col lg:flex-row flex-1 bg-transparent'>
          <SideBar />
          <div className='flex flex-col flex-1 gap-6 p-6'>{children}</div>
        </main>
        <footer className='flex items-center px-6 py-3 h-11 text-xs text-watermark bg-transparent'>
          © Criclabs
        </footer>
      </div>
    </div>
  );
};

export default ProtectedLayout;
