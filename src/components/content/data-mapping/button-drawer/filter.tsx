import { Button } from '@/components/shadcn/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/shadcn/ui/sheet';
import { ListFilter } from 'lucide-react';
import React from 'react';

export const DataMappingFilterDrawer = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant={'outline'}>
          <div className='flex gap-1 justify-center items-center'>
            <ListFilter className='w-4 h-4' />
            <p className='hidden sm:block'>Filter</p>
          </div>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Are you absolutely sure?</SheetTitle>
          <SheetDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};
