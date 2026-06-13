import React from 'react';

import { Alert, Button, Stack } from '@mui/material';

import { dismissDraftRestore, restoreDraft, usePendingDraftRestore } from '../../documents/editor/EditorContext';

export default function DraftRestoreBanner() {
  const pendingDraftRestore = usePendingDraftRestore();

  if (!pendingDraftRestore) {
    return null;
  }

  return (
    <Alert
      severity="info"
      sx={{
        borderRadius: 0,
        alignItems: 'center',
      }}
      action={
        <Stack direction="row" spacing={1}>
          <Button
            color="inherit"
            size="small"
            variant="outlined"
            onClick={() => {
              restoreDraft();
            }}
          >
            Restore
          </Button>
          <Button
            color="inherit"
            size="small"
            onClick={() => {
              dismissDraftRestore();
            }}
          >
            Dismiss
          </Button>
        </Stack>
      }
    >
      A draft from your last session is available.
    </Alert>
  );
}
