import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from '@/components/shadcn/ui/form';
import { type InputProps } from '@/components/shadcn/ui/input';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Search } from '@/components/custom/search';

type FormSearchProps = {
  name: string;
  placeholder?: string;
  label?: string;
  description?: string;
} & InputProps;

export const FormSearch = ({
  name,
  placeholder,
  label,
  description,
  ...rest
}: FormSearchProps): JSX.Element => {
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
            <Search
              placeholder={placeholder}
              {...rest}
              {...field}
              disabled={isSubmitting || rest.disabled}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
