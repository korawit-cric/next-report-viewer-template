import { Button } from '@/components/shadcn/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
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
        <div className='w-full h-full p-6 flex justify-center items-center'>
          <Construction /> <Construction /> <Construction />
        </div>
      </SheetContent>
    </Sheet>
  );
};
