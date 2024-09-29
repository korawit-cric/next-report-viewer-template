'use client';

import { CustomBreadcrumb } from '@/components/custom/custom-breadcrumb';
import { getTitleFromPath } from '@/hooks/utils/get-title';
import { usePathname } from '@/libs/next-intl';

export const ContentHeader = () => {
  const pathname = usePathname();

  return (
      <div className='flex flex-col gap-2'>
        <CustomBreadcrumb />
        <p className='text-2xl font-extrabold tracking-tight'>
          {getTitleFromPath(pathname)}
        </p>
      </div>
  );
};
