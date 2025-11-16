import { useState } from 'react';
import ConfirmDialog from '../ConfirmDialog';
import { Button } from '@/components/ui/button';

export default function ConfirmDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4 bg-background space-y-4">
      <Button onClick={() => setOpen(true)}>Show Confirm Dialog</Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Hire this worker?"
        description="Are you sure you want to hire this worker? They will be notified immediately."
        confirmText="Yes, Hire"
        onConfirm={() => {
          console.log('Confirmed!');
          setOpen(false);
        }}
      />
    </div>
  );
}
