import {
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormDescription,
    FormMessage,
  } from '@/components/shadcn/ui/form';
  import React from 'react';
  import { useFormContext } from 'react-hook-form';
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/shadcn/ui/select';
  import type { SelectProps } from '@radix-ui/react-select';
  
  type CustomInputProps = {
    name: string;
    placeholder?: string;
    label?: string;
    description?: string;
    children: React.ReactNode;
  } & SelectProps;
  
  export const CustomSelect = ({
    name,
    placeholder,
    label,
    description,
    children,
    ...rest
  }: CustomInputProps): JSX.Element => {
    const {
      control,
      formState: { isSubmitting },
    } = useFormContext();

    return (
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem>
            {label && <FormLabel>{label}</FormLabel>}
            <FormControl>
              <Select
                disabled={isSubmitting || rest.disabled}
                value={field.value as string | undefined} // Manually set value
                // eslint-disable-next-line react/jsx-handler-names
                onValueChange={field.onChange} // Manually handle change
                {...rest}
              >
                <SelectTrigger className='w-[180px]'>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>{children}</SelectContent>
              </Select>
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        )}
      />
    );
  };
