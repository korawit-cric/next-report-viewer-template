/* eslint-disable max-lines */
import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Button } from '@/components/shadcn/ui/button';
import { cn } from '@/libs/shadcn/utils';
import { Eye, Pencil, Trash } from 'lucide-react';
import type { ColumnDef, ColumnFiltersState } from '@tanstack/react-table';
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

// Mock data array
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

export const DataMappingTab = forwardRef((_, ref) => {
  const [viewMode, setViewMode] = useState<ViewMode>('edit');
  const dataTableRef = useRef<{
    setActionVisibility: (columnId: string, visibility: boolean) => void;
    setMultipleCheckBoxFilters: (columnFilters: ColumnFiltersState) => void;
  }>(null);

  // Expose methods via ref
  useImperativeHandle(ref, () => ({
    setActionVisibility: (columnId: string, visibility: boolean) => {
      dataTableRef.current?.setActionVisibility(columnId, visibility);
    },
    setMultipleCheckBoxFilters: (columnFilters: ColumnFiltersState) => {
      dataTableRef.current?.setMultipleCheckBoxFilters(columnFilters);
    },
  }));

    const arrayInStringFilter = (rows: any, id: string, filterValue: string[]) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      const cellValue = rows.getValue(id) as string; // Get the column's cell value

      // Return true if any of the strings in filterValue exist in the cellValue (case-insensitive)
      return filterValue.some(
        (value) =>
          typeof cellValue === 'string' &&
          cellValue.toLowerCase().includes(value.toLowerCase()),
      );
    };

    const multipleFieldFilter = (rows: any, id: string, filterValue: string | undefined) => {
      const ids = ['title', 'description'];

      return ids.some((_id) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
        const cellValue = rows.getValue(_id) as string | undefined; // Get the column's cell value

        // Return true if filterValue exists in the cellValue (case-insensitive)
        return (
          typeof cellValue === 'string' &&
          typeof filterValue === 'string' &&
          cellValue.toLowerCase().includes(filterValue.toLowerCase())
        );
      });
    };

  const handleDeleteRow = (id: number) => {
    console.log('Delete row:', id);
  };

  const columns: ColumnDef<MockData>[] = [
    {
      accessorKey: 'title',
      header: 'Title',
      filterFn: multipleFieldFilter,
    },
    {
      accessorKey: 'description',
      header: 'Description',
      filterFn: multipleFieldFilter,
    },
    {
      accessorKey: 'department',
      header: 'Department',
      filterFn: arrayInStringFilter
    },
    {
      accessorKey: 'dataSubjectType',
      header: 'Data Subject Type',
      filterFn: arrayInStringFilter
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className='flex items-center gap-2'>
          <DataMappingEditDrawer id={row.original.id} />
          <div
            className='p-3 cursor-pointer hover:border-destructive rounded-md hover:underline'
            onClick={() => handleDeleteRow(row.original.id)}
          >
            <Trash className='h-4 w-4 text-destructive' />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className='h-full'>
      <div className='flex mt-6 mb-5 gap-3'>
        <Button
          className={cn({ 'border-primary text-primary': viewMode === 'edit' })}
          variant='outline'
          onClick={() => {
            setViewMode('edit');
            dataTableRef.current?.setActionVisibility('actions', true);
          }}
        >
          <Pencil className='h-4' /> Edit
        </Button>
        <Button
          className={cn({
            'border-primary text-primary': viewMode === 'visualize',
          })}
          variant='outline'
          onClick={() => {
            setViewMode('visualize');
            dataTableRef.current?.setActionVisibility('actions', false);
          }}
        >
          <Eye className='h-4' /> Visualize
        </Button>
      </div>
      <div className='h-[calc(100%-2.5rem)] bg-white border rounded-md p-6'>
        <DataTable ref={dataTableRef} columns={columns} data={mockData} />
      </div>
    </div>
  );
});

// Set a display name for easier debugging
DataMappingTab.displayName = 'DataMappingTab';

export default DataMappingTab;
