import { Home } from 'lucide-react';
import React from 'react';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbSeparator,
} from '../shadcn/ui/breadcrumb';

export const CustomBreadcrumb = () => {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <Home className="mr-2 h-4 w-4" />
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <p> / </p>
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <p> Current path</p>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};
