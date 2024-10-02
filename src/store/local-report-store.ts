import { mockData } from '@/constants/mockData';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Define the Report interface for local storage
export interface LocalReportStore {
  id: number;
  title: string;
  description: string;
  department: string;
  dataSubjectType?: string;
}

interface ReportStore {
  reports: LocalReportStore[];
  addReport: (report: Omit<LocalReportStore, 'id'>) => void;
  removeReport: (id: number) => void;
  updateReport: (id: number, updatedData: Partial<LocalReportStore>) => void;
}

const generateId = (reports: LocalReportStore[]) => {
    return reports.length > 0
      ? Math.max(...reports.map((report) => report.id)) + 1
      : 1;
  };

export const useLocalReportStore = create<ReportStore>()(
  persist(
    (set) => ({
      reports: [ ...mockData ],
      addReport: (report) =>
        set((state) => {
          const newId = generateId(state.reports);
          const newReport = { ...report, id: newId };

          return {
            reports: [...state.reports, newReport],
          };
        }),
        updateReport: (id: number, updatedData: Partial<LocalReportStore>) =>
          set((state) => ({
            reports: state.reports.map((report) =>
              (report.id === id
                ? { ...report, ...updatedData } // Update only the matching report
                : report)
            ),
          })),
      removeReport: (id) =>
        set((state) => ({
          reports: state.reports.filter((report) => report.id !== id),
        })),
    }),
    {
      name: 'report-storage',
    }
  )
);
