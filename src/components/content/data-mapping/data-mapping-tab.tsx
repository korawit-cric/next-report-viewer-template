/* eslint-disable max-lines */
import { Button } from '@/components/shadcn/ui/button';
import { cn } from '@/libs/shadcn/utils';
import { Eye, Pencil, Trash } from 'lucide-react';
import type { ColumnDef } from '@tanstack/react-table';
import { useRef, useState } from 'react';
import { DataTable } from '@/components/custom/data-table';
import { DataMappingEditDrawer } from '@/components/content/data-mapping/button-drawer/edit';

type ViewMode = 'edit' | 'visualize';

interface MockData {
  id: number;
  title: string;
  description: string;
  department: string;
  dataSubjectType: string;
}

const mockData = [
  {
    id: 1,
    title: 'Employee Data',
    description:
      'Contains information related to employees, such as personal details, job roles, and performance.',
    department: 'Human Resources',
    dataSubjectType: 'Employee',
  },
  {
    id: 2,
    title: 'Customer Data',
    description:
      'Includes customer personal information, purchase history, and feedback.',
    department: 'Sales',
    dataSubjectType: 'Customer',
  },
  {
    id: 3,
    title: 'Vendor Contracts',
    description:
      'Details the contractual agreements with external vendors, including pricing and terms of service.',
    department: 'Procurement',
    dataSubjectType: 'Vendor',
  },
  {
    id: 4,
    title: 'Financial Records',
    description:
      'Contains financial statements, tax information, and audit reports.',
    department: 'Finance',
    dataSubjectType: 'Financial',
  },
  {
    id: 5,
    title: 'Marketing Campaigns',
    description:
      'Information on various marketing initiatives, customer targeting, and campaign outcomes.',
    department: 'Marketing',
    dataSubjectType: 'Customer',
  },
  {
    id: 6,
    title: 'Product Development Plans',
    description:
      'Confidential plans for upcoming product features, timelines, and development strategies.',
    department: 'Research and Development',
    dataSubjectType: 'Internal',
  },
  {
    id: 7,
    title: 'Product Development Plans',
    description:
      'Confidential plans for upcoming product features, timelines, and development strategies.',
    department: 'Research and Development',
    dataSubjectType: 'Internal',
  },
  {
    id: 8,
    title: 'Product Development Plans',
    description:
      'Confidential plans for upcoming product features, timelines, and development strategies.',
    department: 'Research and Development',
    dataSubjectType: 'Internal',
  },
  {
    id: 9,
    title: 'Product Development Plans',
    description:
      'Confidential plans for upcoming product features, timelines, and development strategies.',
    department: 'Research and Development',
    dataSubjectType: 'Internal',
  },
  {
    id: 10,
    title: 'Product Development Plans',
    description:
      'Confidential plans for upcoming product features, timelines, and development strategies.',
    department: 'Research and Development',
    dataSubjectType: 'Internal',
  },
  {
    id: 11,
    title: 'Product Development Plans',
    description:
      'Confidential plans for upcoming product features, timelines, and development strategies.',
    department: 'Research and Development',
    dataSubjectType: 'Internal',
  },
  {
    id: 12,
    title: 'Product Development Plans',
    description:
      'Confidential plans for upcoming product features, timelines, and development strategies.',
    department: 'Research and Development',
    dataSubjectType: 'Internal',
  },
];

export const DataMappingTab = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('edit');
  const dataTableRef = useRef<{
    setActionVisibility: (visibility: boolean) => void;
  }>(null);

  const handleToggleVisibility = (visibility: boolean) => {
    dataTableRef.current?.setActionVisibility(visibility);
  };

  const handleDeleteRow = (id: number) => {
    // TODO: Implement delete row logic
    // ...
    // eslint-disable-next-line no-console
    console.log('Delete row:', id);
  };

  const dataMappingButtons = [
    {
      label: 'Edit',
      icon: <Pencil className='h-4' />,
      mode: 'edit',
      onClick: () => handleToggleVisibility(true),
    },
    {
      label: 'Visualize',
      icon: <Eye className='h-4' />,
      mode: 'visualize',
      onClick: () => handleToggleVisibility(false),
    },
  ];

  const columns: ColumnDef<MockData>[] = [
    {
      accessorKey: 'title',
      header: 'Title',
    },
    {
      accessorKey: 'description',
      header: 'Description',
    },
    {
      accessorKey: 'department',
      header: 'Department',
    },
    {
      accessorKey: 'dataSubjectType',
      header: 'Data Subject Type',
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        return (
          <div className='flex items-center gap-2'>
           <DataMappingEditDrawer id={row.original.id}/>
            <div className='p-3 cursor-pointer hover:border-destructive rounded-md'>
              <Trash
                className='h-4 w-4 text-destructive'
                onClick={() => handleDeleteRow(row.original.id)}
              />
            </div>
          </div>
        );
      },
    },
  ];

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
              button.onClick();
            }}
          >
            {button.icon}
            {button.label}
          </Button>
        ))}
      </div>
      <div className='h-[calc(100%-2.5rem)] bg-white border rounded-md p-6'>
        <DataTable ref={dataTableRef} columns={columns} data={mockData} />
      </div>
    </div>
  );
};
