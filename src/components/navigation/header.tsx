'use client';

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/shadcn/ui/dropdown-menu';
import { CircleUser } from 'lucide-react';
import { Button } from '@/components/shadcn/ui/button';
import LogoIcon from '@/assets/icons/logo.svg';
import ArrowDown from '@/assets/icons/arrow-down.svg';
import { signOut, useSession } from 'next-auth/react';
import { useLoading } from '@/hooks/utils/use-loading';

export const Header = (): JSX.Element => {
  const { openErrorToast, openLoadingToast, closeLoadingToast } = useLoading ()
  const { data: session } = useSession();
  const handleSignOut = async () => {
    try {
      openLoadingToast();
      await signOut();
      closeLoadingToast();
    } catch {
      closeLoadingToast();
      openErrorToast(`Error signing out!`)
    }
  };

  return (
    <header className='flex h-16 items-center gap-4 border-b bg-white px-4 md:px-6 sticky mdr:relative top-0 z-50'>
      <LogoIcon />
      <div className='flex w-full justify-between items-center'>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className='flex items-center gap-2'>
              <p className='text-base font-medium text-text'>
                PDPA / International School
              </p>
              <ArrowDown />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align='start'
            className='min-w-[240px] rounded-none p-2'
          >
            <DropdownMenuItem>
              <p className='text-base font-medium text-text'>
                PDPA / International School
              </p>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className='rounded-full' size='icon' variant='secondary'>
              <CircleUser className='h-5 w-5' />
              <span className='sr-only'>Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align='end'
            className='min-w-56 rounded-none p-4'
          >
            <DropdownMenuLabel>
              <p className='text-base font-medium text-text'>
                Hello,{session?.user.name}.
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
              <p className='text-base font-medium text-destructive'>Logout</p>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
