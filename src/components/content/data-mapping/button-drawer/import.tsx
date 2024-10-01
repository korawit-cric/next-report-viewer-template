import { Button } from '@/components/shadcn/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
  SheetTitle,
} from '@/components/shadcn/ui/sheet';
import { ArrowDownToLine, Construction } from 'lucide-react';
import React from 'react';

export const DataMappingImportDrawer = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant={'outline'}>
          <div className='flex gap-1 justify-center items-center'>
            <ArrowDownToLine className='w-4 h-4' />
            <p className='hidden sm:block'>Import</p>
          </div>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle>
          <div className='flex justify-between items-center h-16 border-b p-6 '>
            <div className='flex gap-2 justify-center items-center'>
              <ArrowDownToLine className='w-4 h-4' />
              <p className='hidden sm:block'>Import</p>
            </div>
            <div
              className='flex rounded-md gap-3'
              data-testid='drawer-header-button'
            >
              <SheetClose asChild>
                <Button variant={'ghost'}> Cancel </Button>
              </SheetClose>
              <Button disabled className='max-w-16'>
                Import
              </Button>
            </div>
          </div>
        </SheetTitle>

        <div className='w-full h-full p-6 flex justify-center items-center'>
          <Construction /> <Construction /> <Construction />
        </div>
      </SheetContent>
    </Sheet>
  );
};
