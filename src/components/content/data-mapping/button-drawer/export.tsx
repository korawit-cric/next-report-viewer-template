import { Button } from '@/components/shadcn/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
} from '@/components/shadcn/ui/sheet';
import { ArrowUpFromLine, Construction } from 'lucide-react';
import React from 'react';

export const DataMappingExportDrawer = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant={'outline'}>
          <div className='flex gap-1 justify-center items-center'>
            <ArrowUpFromLine className='w-4 h-4' />
            <p className='hidden sm:block'>Export</p>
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
