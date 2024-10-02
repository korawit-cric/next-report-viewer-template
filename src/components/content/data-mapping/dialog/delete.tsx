import {
  DialogHeader,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/shadcn/ui/dialog';
import type { Report } from '../data-mapping-tab';
import { DialogClose } from '@radix-ui/react-dialog';
import { Button } from '@/components/shadcn/ui/button';
import { useSession } from 'next-auth/react';
import { useDbReport } from '@/hooks/report/use-report';
import { useLoading } from '@/hooks/utils/use-loading';
import { api } from '@/libs/trpc/react';
import { useLocalReportStore } from '@/store/local-report-store';

export const DataMappingDeleteDialog = ({
  isOpen,
  setIsOpen,
  currentReport,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  currentReport: Report | null;
}) => {
  const utils = api.useUtils();
  const { data: session } = useSession();
  const { removeReport: deleteLocalReport } = useLocalReportStore();
  const { deleteReport: deleteDbReport } = useDbReport().deleteReportMutation();
  const { openLoadingToast, closeLoadingToast, openErrorToast } = useLoading();

  const handleDeleteRow = (id?: number) => {
    if (!id) return;

    if (session?.user.isGuest) {
      try {
        openLoadingToast();

        deleteLocalReport(id);
      } catch (error) {
        openErrorToast('Error deleting report!');
      } finally {
        closeLoadingToast();

        return;
      }
    }

    deleteDbReport(
      { id },
      {
        onSuccess: () => {
          utils.report.invalidate();
        },
        onError: () => {
          openErrorToast(`Error deleting report!`);
        },
      },
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className='p-8 rounded-md'>
        <DialogHeader>
          <DialogTitle>Delete &apos;{currentReport?.title}&apos;?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            record from your{' '}
            {session?.user.isGuest ? 'local storage' : 'account'}.
          </DialogDescription>
        </DialogHeader>
        <div className='flex gap-4 w-full justify-end items-center mt-4'>
          <DialogClose onClick={() => setIsOpen(false)}>
            <Button variant={'ghost'}> Close</Button>
          </DialogClose>
          <DialogClose
            onClick={() => {
              setIsOpen(false);
              handleDeleteRow(currentReport?.id);
            }}
          >
            <Button> Confirm</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
};
