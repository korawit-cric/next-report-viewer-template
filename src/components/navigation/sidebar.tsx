'use client';

import { usePathname, useRouter } from '@/libs/next-intl/navigation';
import { cn } from '@/libs/shadcn/utils';
import {
  DataMappingIcon,
  GovernanceDocumentIcon,
  EmployeeAwarenessIcon,
  SubjectAccessRequestIcon,
  DataProcessorIcon,
  DataBreachRegisterIcon,
} from '@/components/icon/sidebar-icons';
import { ROUTES } from '@/routes';

export const SideBar = (): JSX.Element => {

  const router = useRouter();
  const pathname = usePathname();

  const handleMenuClick = ( path: string) => {
    router.push(path);
  };

  const links = [
    { label: 'Data Mapping', path: ROUTES.DATA_MAPPING, icon: DataMappingIcon },
    { label: 'Governance Document', path: ROUTES.GOVERNANCE_DOCUMENT, icon: GovernanceDocumentIcon },
    { label: 'Employee Awareness', path: ROUTES.EMPLOYEE_AWARENESS, icon: EmployeeAwarenessIcon },
    {
      label: 'Subject Access Request',
      path: ROUTES.SUBJECT_ACCESS_REQUEST,
      icon: SubjectAccessRequestIcon,
    },
    { label: 'Data Processor', path: ROUTES.DATA_PROCESSOR, icon: DataProcessorIcon },
    { label: 'Data Breach Register', path: ROUTES.DATA_BREACH_REGISTER, icon: DataBreachRegisterIcon },
  ];

  // Function to render icon with dynamic stroke color
  const renderIcon = (IconComponent: any, isActive: boolean) => (
    <IconComponent
      height={'24'}
      stroke={isActive ? '#258c3e' : '#000000d9'}
      width={'24'}
    />
  );

  return (
    <nav className='w-full lg:max-w-[248px] max-h-[56px] lg:max-h-screen p-4 lg:p-6 flex flex-row lg:flex-col gap-2 text-sm text-text overflow-auto'>
      {links.map((link, index) => (
        <div
          key={index}
          className={cn('flex items-center gap-2 py-2 font-medium hover:underline cursor-pointer text-nowrap flex-nowrap', {
            'font-semibold text-primary': pathname === link.path,
          })}
          onClick={() => handleMenuClick(link.path)} // Set the active link on click
        >
          {renderIcon(link.icon, pathname === link.path)}
          {/* Render the icon with dynamic stroke color */}
          <span>{link.label}</span> {/* Render the label next to the icon */}
        </div>
      ))}
    </nav>
  );
};
