/* eslint-disable react/jsx-max-depth */
import { CustomInput } from '@/components/form/custom-input';
import { CustomSelect } from '@/components/form/custom-select';
import { CustomTextarea } from '@/components/form/custom-textarea';
import FormWrapper from '@/components/form/form-wrapper';
import { Button } from '@/components/shadcn/ui/button';
import { SelectItem as CustomSelectItem } from '@/components/shadcn/ui/select';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
  SheetTitle,
} from '@/components/shadcn/ui/sheet';
import { Plus } from 'lucide-react';
import React from 'react';
import { z } from 'zod';

export const DataMappingNewDataDrawer = () => {
  // Example options for the select
  // const selectOptions = [
  //   { value: 'option1', label: 'Option 1' },
  //   { value: 'option2', label: 'Option 2' },
  // ];

  const handleSubmit = () =>
    // data: Record<string, any>,
    // event?: React.BaseSyntheticEvent,
    {
      // console.log('Form submitted with data:', data);
      // Add your submit logic here
    };

  const newDataSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    department: z.string().min(1, 'Department is required'),
    dataSubjectType: z.string().optional(),
  });

  return (
    <Sheet>
      <SheetTrigger asChild className='flex-grow w-full'>
        <Button className='flex-grow w-full' variant={'default'}>
          <div className='flex gap-1 justify-center items-center'>
            <Plus className='w-4 h-4' />
            New Data
          </div>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <FormWrapper schema={newDataSchema} onSubmit={handleSubmit}>
          <SheetTitle>
            <div className='flex justify-between items-center h-16 border-b p-6 '>
              <p className='text-md font-semibold'>New Data</p>
              <div
                className='flex rounded-md gap-3'
                data-testid='drawer-header-button'
              >
                <SheetClose asChild>
                  <Button type='button' variant={'ghost'}>
                    Cancel
                  </Button>
                </SheetClose>
                <Button className='max-w-16' type='submit'>
                  Save
                </Button>
              </div>
            </div>
          </SheetTitle>

          <div className='py-4 px-6' data-testid='drawer-content'>
            <CustomInput label='Title' name='title' />
            <CustomTextarea label='Description' name='description' />
            <CustomSelect label='Department' name='department' placeholder='-'>
              <CustomSelectItem value='wee'> wee</CustomSelectItem>
              <div className='py-2 text-primary flex justify-center items-center text-sm fomt-normal border-t cursor-pointer hover:underline'>
                + Add Department
              </div>
            </CustomSelect>
            <CustomSelect
              label='Data Subject Type (Optional)'
              name='dataSubjectType'
              placeholder='-'
            >
              <CustomSelectItem value='wee'> wee</CustomSelectItem>
              <div className='py-2 text-primary flex justify-center items-center text-sm fomt-normal border-t cursor-pointer hover:underline'>
                {' '}
                + Add Department
              </div>
            </CustomSelect>
          </div>
        </FormWrapper>
      </SheetContent>
    </Sheet>
  );
};
