/* eslint-disable max-lines */
import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Button } from '@/components/shadcn/ui/button';
import { cn } from '@/libs/shadcn/utils';
import { ChevronsUpDown, Eye, Pencil, Trash } from 'lucide-react';
import type { ColumnDef, ColumnFiltersState } from '@tanstack/react-table';
import { DataTable } from '@/components/custom/data-table';
import { DataMappingEditDrawer } from '@/components/content/data-mapping/button-drawer/edit';
import { useDbReport } from '@/hooks/report/use-report';
import { useSession } from 'next-auth/react';
import { useLocalReportStore } from '@/store/local-report-store';
import { DataMappingDeleteDialog } from './dialog/delete';

type ViewMode = 'edit' | 'visualize';

export interface Report {
  id: number;
  title: string;
  description: string;
  department: string;
  dataSubjectType: string;
}

export const DataMappingTab = forwardRef((_, ref) => {
  const { data: session } = useSession();
  const { reports } = useLocalReportStore();
  const { data } = useDbReport().getReport();

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openEditDrawer, setOpenEditDrawer] = useState(false);
  const [currentReport, setCurrentReport] = useState<Report | null>(null);

  const dataGateway = () => {
    if (session?.user.isGuest) {
      return reports;
    }

    return data || [];
  };

  const [viewMode, setViewMode] = useState<ViewMode>('edit');
  const dataTableRef = useRef<{
    setActionVisibility: (columnId: string, visibility: boolean) => void;
    setMultipleCheckBoxFilters: (columnFilters: ColumnFiltersState) => void;
    setSorting: (id: string) => void;
  }>(null);

  // Expose methods via ref
  useImperativeHandle(ref, () => ({
    setActionVisibility: (columnId: string, visibility: boolean) => {
      dataTableRef.current?.setActionVisibility(columnId, visibility);
    },
    setMultipleCheckBoxFilters: (columnFilters: ColumnFiltersState) => {
      dataTableRef.current?.setMultipleCheckBoxFilters(columnFilters);
    },
    setSorting: (id: string) => {
      dataTableRef.current?.setSorting(id);
    },
  }));

  const arrayInStringFilter = (
    rows: any,
    id: string,
    filterValue: string[],
  ) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const cellValue = rows.getValue(id) as string; // Get the column's cell value

    // Return true if any of the strings in filterValue exist in the cellValue (case-insensitive)
    return filterValue.some(
      (value) =>
        typeof cellValue === 'string' &&
        cellValue.toLowerCase().includes(value.toLowerCase()),
    );
  };

  const multipleFieldFilter = (
    rows: any,
    id: string,
    filterValue: string | undefined,
  ) => {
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

  const columns: ColumnDef<Report>[] = [
    {
      accessorKey: 'title',
      filterFn: multipleFieldFilter,
      header: () => {
        return (
          <Button
            className='w-full flex justify-between items-center p-0'
            variant='ghost'
            onClick={() => dataTableRef.current?.setSorting('title')}
          >
            Title
            <ChevronsUpDown className='ml-2 h-4 w-4' />
          </Button>
        );
      },
    },
    {
      accessorKey: 'description',
      filterFn: multipleFieldFilter,
      header: () => {
        return (
          <Button
            className='w-full flex justify-between items-center p-0'
            variant='ghost'
            onClick={() => dataTableRef.current?.setSorting('description')}
          >
            Description
            <ChevronsUpDown className='ml-2 h-4 w-4' />
          </Button>
        );
      },
    },
    {
      accessorKey: 'department',
      filterFn: arrayInStringFilter,
      header: () => {
        return (
          <Button
            className='w-full flex justify-between items-center p-0'
            variant='ghost'
            onClick={() => dataTableRef.current?.setSorting('department')}
          >
            Department
            <ChevronsUpDown className='ml-2 h-4 w-4' />
          </Button>
        );
      },
    },
    {
      accessorKey: 'dataSubjectType',
      filterFn: arrayInStringFilter,
      header: () => {
        return (
          <Button
            className='w-full flex justify-between items-center p-0'
            variant='ghost'
            onClick={() => dataTableRef.current?.setSorting('dataSubjectType')}
          >
            Data Subject Type
            <ChevronsUpDown className='ml-2 h-4 w-4' />
          </Button>
        );
      },
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className='flex items-center gap-2'>
          <div
            className='p-3 cursor-pointer hover:border-watermark rounded-md hover:underline'
            onClick={() => {
              setCurrentReport(row.original);
              setOpenEditDrawer(true);
            }}
          >
            <Pencil className='h-4 w-4' />
          </div>
          <div
            className='p-3 cursor-pointer hover:border-destructive rounded-md hover:underline'
            // eslint-disable-next-line max-statements-per-line
            onClick={() => {
              setCurrentReport(row.original);
              setOpenDeleteDialog(true);
            }}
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
        <DataTable ref={dataTableRef} columns={columns} data={dataGateway()} />
      </div>
      <DataMappingDeleteDialog
        currentReport={currentReport}
        isOpen={openDeleteDialog}
        setIsOpen={setOpenDeleteDialog}
      />
      <DataMappingEditDrawer data={currentReport} isOpen={openEditDrawer} setIsOpen={setOpenEditDrawer} />
    </div>
  );
});

// Set a display name for easier debugging
DataMappingTab.displayName = 'DataMappingTab';

export default DataMappingTab;
