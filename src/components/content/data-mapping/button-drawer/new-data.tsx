'use client';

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
import { departmentOptions, dataSubjectTypeOptions } from '@/constants/role';
import { useDbReport } from '@/hooks/report/use-report';
import { useLoading } from '@/hooks/utils/use-loading';
import { api } from '@/libs/trpc/react';
import type { NewDataSchemaType } from '@/schema/new-data-schema';
import { newDataSchema } from '@/schema/new-data-schema';
import { useLocalReportStore } from '@/store/local-report-store';
import { Plus } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React from 'react';

export const DataMappingNewDataDrawer = () => {
  const utils = api.useUtils();
  const { data: session } = useSession();
  const { addReport } = useLocalReportStore();
  const { createReport } = useDbReport().createReportMutation();
  const { openLoadingToast, closeLoadingToast, openErrorToast } = useLoading();

  const handleSubmit = (form: NewDataSchemaType) => {
    if (session?.user.isGuest) {
      try {
        openLoadingToast();

        addReport(form);
      } catch (error) {
        openErrorToast(`Error creating report!`);
      } finally {
        closeLoadingToast();

        return;
      }
    }

    openLoadingToast();

    createReport(form, {
      onSuccess: () => {
        utils.report.invalidate();
        closeLoadingToast();
      },
      onError: () => {
        openErrorToast(`Error creating report!`);
      },
    });

    return;
  };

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
        <FormWrapper<NewDataSchemaType, typeof newDataSchema>
          schema={newDataSchema}
          onSubmit={handleSubmit}
        >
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
                <SheetClose asChild>
                  <Button className='max-w-16' type='submit'>
                    Save
                  </Button>
                </SheetClose>
              </div>
            </div>
          </SheetTitle>

          <div className='py-4 px-6' data-testid='drawer-content'>
            <CustomInput label='Title' name='title' />
            <CustomTextarea label='Description' name='description' />

            {/* Department Select */}
            <CustomSelect label='Department' name='department' placeholder='-'>
              {departmentOptions.map((option) => (
                <CustomSelectItem key={option.value} value={option.value}>
                  {option.label}
                </CustomSelectItem>
              ))}
              {/* FOR FURTHER ROLE CRUD IMPLEMENTATION */}
              {/* <div className='py-2 text-primary flex justify-center items-center text-sm font-normal border-t cursor-pointer hover:underline'>
                + Add Department
              </div> */}
            </CustomSelect>

            {/* Data Subject Type Select */}
            <CustomSelect
              label='Data Subject Type (Optional)'
              name='dataSubjectType'
              placeholder='-'
            >
              {dataSubjectTypeOptions.map((option) => (
                <CustomSelectItem key={option.value} value={option.value}>
                  {option.label}
                </CustomSelectItem>
              ))}
              {/* FOR FURTHER ROLE CRUD IMPLEMENTATION */}
              {/* <div className='py-2 text-primary flex justify-center items-center text-sm font-normal border-t cursor-pointer hover:underline'>
                + Add Data Subject Type
              </div> */}
            </CustomSelect>
          </div>
        </FormWrapper>
      </SheetContent>
    </Sheet>
  );
};
