/* eslint-disable max-len */
import {
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormDescription,
    FormMessage,
  } from '@/components/shadcn/ui/form';
  import React from 'react';
  import type { ControllerRenderProps, FieldValues} from 'react-hook-form';
import { useFormContext } from 'react-hook-form';
  import { Checkbox } from '@/components/shadcn/ui/checkbox'; // Assuming you have a Checkbox component
  import type { CheckboxProps, CheckedState } from '@radix-ui/react-checkbox';
  
  type CustomCheckboxProps = {
    name: string;
    value: string; // Add value prop to represent the checkbox value
    label?: string;
    description?: string;
  } & CheckboxProps;

  export const CustomCheckbox = ({
    name,
    value, // Accept value as a prop
    label,
    description,
    ...rest
  }: CustomCheckboxProps): JSX.Element => {
    const {
      control,
      formState: { isSubmitting },
    } = useFormContext();

    return (
      <FormField
        control={control}
        name={name}
        render={({ field }: { field: ControllerRenderProps<FieldValues> }) => (
          <FormItem>
            <div className='flex gap-2 items-center'>
              <FormControl>
                <Checkbox
                  {...rest}
                  {...field}
                  checked={(field.value as Array<string> | undefined)?.includes(value)} // Check if the value is in the array
                  disabled={isSubmitting || rest.disabled}
                  onCheckedChange={(checkedState: CheckedState) => {
                    const newValue = checkedState
                      ? [...((field.value as Array<string> | undefined) || []), value] // Ensure to handle initial value correctly
                      : (field.value as Array<string>).filter((v: string) => v !== value);
                    field.onChange(newValue); // Update the form state with the new array
                  }}
                />
              </FormControl>
              {label && <FormLabel>{label}</FormLabel>}
              <FormMessage />
            </div>
            {description && <FormDescription>{description}</FormDescription>}
          </FormItem>
        )}
      />
    );
  };
  