'use client';

import { ContentHeader } from '@/components/custom/content-header';
import {
  DataMappingIcon,
  GovernanceDocumentIcon,
} from '@/components/icon/sidebar-icons';
import { ROUTES } from '@/routes';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/components/shadcn/ui/tabs';
import { useRef, useState } from 'react';
import { CollectionSourcesTab } from '@/components/content/data-mapping/collection-sources-tab';
import { DataMappingTab } from '@/components/content/data-mapping/data-mapping-tab';
import { DataMappingFilterDrawer } from '@/components/content/data-mapping/button-drawer/filter';
import { DataMappingExportDrawer } from '@/components/content/data-mapping/button-drawer/export';
import { DataMappingImportDrawer } from '@/components/content/data-mapping/button-drawer/import';
import { DataMappingNewDataDrawer } from '@/components/content/data-mapping/button-drawer/new-data';
import type { ColumnFiltersState } from '@tanstack/react-table';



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

  const dataTableRef = useRef<{
    setActionVisibility: (columnId: string, visibility: boolean) => void;
    setMultipleCheckBoxFilters: (columnFilters: ColumnFiltersState) => void;
  }>(null);

  const handleMultipleCheckBoxFilters = (columnFilters: ColumnFiltersState) => {
    dataTableRef.current?.setMultipleCheckBoxFilters(columnFilters);
  };

  const headerButtons = [
    <DataMappingFilterDrawer key='filter' onMultipleCheckBoxFilters={handleMultipleCheckBoxFilters} />,
    <DataMappingExportDrawer key='export' />,
    <DataMappingImportDrawer key='import' />,
    <DataMappingNewDataDrawer key='new-data' />,
  ];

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
            // eslint-disable-next-line react/jsx-key
            <div key={button.key}>{button}</div> // Add a key for each button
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
              onClick={() => {
                setActiveTab(tab.value);
              }}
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
          <DataMappingTab ref={dataTableRef} />
        </TabsContent>
        <TabsContent
          className='h-[calc(100%-0.25rem-0.5rem)]'
          value='collection-sources'
        >
          <CollectionSourcesTab />
        </TabsContent>
      </Tabs>
    </>
  );
};
export default DataMappingPage;
