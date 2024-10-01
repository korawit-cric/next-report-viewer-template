/* eslint-disable react/jsx-max-depth */
import { CustomCheckbox } from '@/components/form/custom-checkbox';
import { CustomSearch } from '@/components/form/custom-search';
import FormWrapper from '@/components/form/form-wrapper';
import { Button } from '@/components/shadcn/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
  SheetTitle,
} from '@/components/shadcn/ui/sheet';
import type { ColumnFiltersState } from '@tanstack/react-table';
import { ListFilter } from 'lucide-react';
import React from 'react';
import { z } from 'zod';

const departmentOptions = [
  { value: 'Human Resources', label: 'Human Resources' },
  { value: 'IT/IS', label: 'IT/IS' },
  { value: 'Admission', label: 'Admission' },
  { value: 'Marketing', label: 'Marketing' },
];

const dataSubjectTypeOptions = [
  { value: 'Employees', label: 'Employees' },
  { value: 'Faculty Staff', label: 'Faculty Staff' },
  { value: 'Students', label: 'Students' },
];

export const DataMappingFilterDrawer = ({
  onMultipleCheckBoxFilters,
}: {
  onMultipleCheckBoxFilters: (columnFiltersState: ColumnFiltersState) => void;
}) => {
  // Schema with arrays to handle multiple checkbox selections
  const filterFormSchema = z.object({
    search: z.string().optional(),
    department: z.array(z.string()).optional(), // Array for multiple departments
    dataSubjectType: z.array(z.string()).optional(), // Array for multiple data subjects
  });

  type FilterFormType = z.infer<typeof filterFormSchema>;

  // Handle form submission
  const onSubmit = (data: FilterFormType) => {
    console.log(data);
    const arrangedFilterData = [
      { id: 'title', value: data.search },
      { id: 'description', value: data.search },
      { id: 'department', value: data.department },
      { id: 'dataSubjectType', value: data.dataSubjectType },
    ];
    onMultipleCheckBoxFilters(arrangedFilterData);
  };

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
        <FormWrapper schema={filterFormSchema} onSubmit={onSubmit}>
          <SheetTitle>
            <div className='flex justify-between items-center h-16 border-b p-6'>
              <div className='flex gap-2 justify-center items-center'>
                <ListFilter className='w-4 h-4' />
                <p className='hidden sm:block'>Filter</p>
              </div>
              <div
                className='flex rounded-md gap-3'
                data-testid='drawer-header-button'
              >
                <SheetClose asChild>
                  <Button variant={'ghost'}>Cancel</Button>
                </SheetClose>
                <Button className='max-w-16' type='submit'>
                  Filter
                </Button>
              </div>
            </div>
          </SheetTitle>

          <div className='w-full h-full'>
            <CustomSearch
              className='border-b rounded-none text-sm'
              name={'search'}
              placeholder='Search filter'
            />
            <div className='py-4 px-6 flex flex-col gap-8'>
              {/* Department Section */}
              <div className='flex flex-col gap-3'>
                <p className='text-xs font-semibold text-sub-text'>
                  DEPARTMENT
                </p>
                <div className='flex flex-col gap-3'>
                  {departmentOptions.map((option) => (
                    <CustomCheckbox
                      key={option.value}
                      className='text-test text-md font-normal'
                      label={option.label}
                      name={'department'}
                      value={option.value} // Use the value from departmentOptions
                    />
                  ))}
                </div>
              </div>

              {/* Data Subject Section */}
              <div className='flex flex-col gap-3'>
                <p className='text-xs font-semibold text-sub-text'>
                  DATA SUBJECT
                </p>
                <div className='flex flex-col gap-3'>
                  {dataSubjectTypeOptions.map((option) => (
                    <CustomCheckbox
                      key={option.value}
                      className='text-test text-md font-normal'
                      label={option.label}
                      name={'dataSubjectType'}
                      value={option.value} // Use the value from dataSubjectTypeOptions
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FormWrapper>
      </SheetContent>
    </Sheet>
  );
};
