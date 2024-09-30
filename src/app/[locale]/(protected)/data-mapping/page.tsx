'use client';

import { ContentHeader } from '@/components/custom/content-header';
import {
  DataMappingIcon,
  GovernanceDocumentIcon,
} from '@/components/icon/sidebar-icons';
import type { ButtonProps } from '@/components/shadcn/ui/button';
import { Button } from '@/components/shadcn/ui/button';
import { ROUTES } from '@/routes';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/components/shadcn/ui/tabs';
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  ListFilter,
  Plus,
} from 'lucide-react';
import { useState } from 'react';
import { CollectionSourcesTab } from '@/components/content/data-mapping/collection-sources-tab';
import { DataMappingTab } from '@/components/content/data-mapping/data-mapping-tab';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/shadcn/ui/sheet';
import { useToast } from '@/hooks/utils/use-toast';

const headerButtons = [
  {
    icon: <ListFilter className='w-4 h-4' />,
    label: 'Filter',
    variant: 'outline',
  },
  {
    icon: <ArrowDownToLine className='w-4 h-4' />,
    label: 'Export',
    variant: 'outline',
  },
  {
    icon: <ArrowUpFromLine className='w-4 h-4' />,
    label: 'Import',
    variant: 'outline',
  },
  { icon: <Plus className='w-4 h-4' />, label: 'New Data', variant: 'default' },
];

const tabs = [
  {
    label: 'Data Mapping',
    path: ROUTES.DATA_MAPPING,
    icon: DataMappingIcon,
    value: 'data-mapping',
  },
  {
    label: 'Collection Sources',
    path: ROUTES.GOVERNANCE_DOCUMENT,
    icon: GovernanceDocumentIcon,
    value: 'collection-sources',
  },
];

const DataMappingPage = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState('data-mapping');

  // Function to render icon with dynamic stroke color
  const renderIcon = (IconComponent: any, isActive: boolean) => (
    <IconComponent
      height={'24'}
      stroke={isActive ? 'var(--text-color)' : 'var(--sub-text-color)'}
      width={'24'}
    />
  );

  return (
    <>
      <ContentHeader>
        <div className='flex gap-3'>
          {headerButtons.map((button) => (
            <Sheet key={button.label}>
              <SheetTrigger asChild>
                <Button variant={button.variant as ButtonProps['variant']}>
                  <div className='flex gap-1 justify-center items-center'>
                    {button.icon}
                    {button.label}
                  </div>
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Are you absolutely sure?</SheetTitle>
                  <SheetDescription>
                    This action cannot be undone. This will permanently delete
                    your account and remove your data from our servers.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          ))}
        </div>
      </ContentHeader>
      <Tabs
        className='relative mr-auto w-full h-full'
        defaultValue='data-mapping'
      >
        <TabsList className='w-full justify-start rounded-none border-b bg-transparent p-0'>
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              className='relative flex gap-2 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-sub-text shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none '
              value={tab.value}
              onClick={() => {setActiveTab(tab.value)}}
            >
              {renderIcon(tab.icon, tab.value === activeTab)}
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent
          className='h-[calc(100%-2.5rem-0.5rem)]'
          value='data-mapping'
        >
          <DataMappingTab />
        </TabsContent>
        <TabsContent
          className='h-[calc(100%-2.5rem-0.5rem)]'
          value='collection-sources'
        >
          <CollectionSourcesTab />
        </TabsContent>
      </Tabs>
    </>
  );
};
export default DataMappingPage;
