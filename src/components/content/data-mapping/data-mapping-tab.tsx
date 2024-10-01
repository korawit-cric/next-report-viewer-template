import { Button } from '@/components/shadcn/ui/button';
import {
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Table,
} from '@/components/shadcn/ui/table';
import { cn } from '@/libs/shadcn/utils';
import { Eye, Pencil } from 'lucide-react';
import React from 'react';

type ViewMode = 'edit' | 'visualize';

const dataMappingButtons = [
  {
    label: 'Edit',
    icon: <Pencil className='h-4' />,
    mode: 'edit',
  },
  {
    label: 'Visualize',
    icon: <Eye className='h-4' />,
    mode: 'visualize',
  },
];

export const DataMappingTab = () => {
  const [viewMode, setViewMode] = React.useState<ViewMode>('edit');

  return (
    <div className=' h-full'>
      <div className='flex mt-6 mb-5 gap-3'>
        {dataMappingButtons.map((button) => (
          <Button
            key={button.mode}
            className={cn({
              'border-primary text-primary': viewMode === button.mode,
            })}
            variant='outline'
            onClick={() => {
              setViewMode(button.mode as ViewMode);
            }}
          >
            {button.icon}
            {button.label}
          </Button>
        ))}
      </div>
      <div className='h-[calc(100%-2.5rem)] bg-white border rounded-md p-6'>
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className='w-[100px]'>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead className='text-right'>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className='font-medium'>INV001</TableCell>
              <TableCell>Paid</TableCell>
              <TableCell>Credit Card</TableCell>
              <TableCell className='text-right'>$250.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
