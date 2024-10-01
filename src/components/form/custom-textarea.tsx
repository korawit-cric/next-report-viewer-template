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
import type { TextareaProps } from '@/components/shadcn/ui/textarea';
import { Textarea } from '@/components/shadcn/ui/textarea';

type CustomInputProps = {
  name: string;
  placeholder?: string;
  label?: string;
  description?: string;
} & TextareaProps;

export const CustomTextarea = ({
  name,
  placeholder,
  label,
  description,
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
            <Textarea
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
