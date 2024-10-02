import { create } from 'zustand';
import type { ColumnFiltersState } from '@tanstack/react-table';

interface TableState {
  columnFilters: ColumnFiltersState;
  setColumnFilters: (updaterOrValue: ColumnFiltersState | ((old: ColumnFiltersState) => ColumnFiltersState)) => void;
}

export const useFilterStore = create<TableState>((set) => ({
  sorting: [],
  columnFilters: [],
  setColumnFilters: (updaterOrValue: ColumnFiltersState | ((old: ColumnFiltersState) => ColumnFiltersState)) =>
    set((state) => ({
      columnFilters: typeof updaterOrValue === 'function' ? updaterOrValue(state.columnFilters) : updaterOrValue,
    })),
}));
