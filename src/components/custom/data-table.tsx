"use client";

import React, { forwardRef, useImperativeHandle, useState } from "react";
import type {
  ColumnDef,
  VisibilityState
} from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  useReactTable
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/ui/table";

interface DataTableProps<TData> {
    columns: ColumnDef<TData>[];
    data: TData[];
  }

// Wrap DataTable with forwardRef
export const DataTable = forwardRef((
  { columns, data }: DataTableProps<any>,
  ref: React.Ref<{ setActionVisibility: (visibility:boolean) => void }>
) => {
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnVisibility,
    },
  });

  // Directly set the visibility based on the passed parameter
  const setActionVisibility = (visibility: boolean) => {
    const column = table.getAllColumns().find((_column) => _column.id === "actions");
    column?.toggleVisibility(visibility);
  };

  // Expose setActionVisibility via ref
  useImperativeHandle(ref, () => ({
    setActionVisibility,
  }));

  return (
    <div className="h-full flex flex-col justify-between">
      <Table>
        <TableHeader className="text-nowrap text-background">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell className="h-24 text-center" colSpan={columns.length}>
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className='w-full flex justify-end items-end text-sub-text text-sm font-normal'>Showing {data.length ? '1': '0'}-{data.length} of {data.length} results</div>
    </div>
  );
});

DataTable.displayName = 'DataTable'; // Optional, but recommended for better debugging

