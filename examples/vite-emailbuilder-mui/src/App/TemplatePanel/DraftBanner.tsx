import React from 'react';

import { Alert, Button, Snackbar } from '@mui/material';

import {
  dismissDraftBanner,
  discardDraft,
  resetToOriginal,
  restoreAvailableDraft,
  useDraftSavedAt,
  useDraftStatus,
} from '../../documents/editor/EditorContext';

function formatSavedAt(savedAt: number | null): string {
  if (!savedAt) {
    return '';
  }
  try {
    return new Date(savedAt).toLocaleString();
  } catch {
    return '';
  }
}

export default function DraftBanner() {
  const draftStatus = useDraftStatus();
  const draftSavedAt = useDraftSavedAt();

  if (draftStatus === 'none') {
    return null;
  }

  const savedAt = formatSavedAt(draftSavedAt);
  const suffix = savedAt ? ` from ${savedAt}` : '';

  if (draftStatus === 'restored') {
    return (
      <Snackbar open anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert
          severity="success"
          onClose={dismissDraftBanner}
          action={
            <Button color="inherit" size="small" onClick={resetToOriginal}>
              Reset to original
            </Button>
          }
        >
          Restored your unsaved draft{suffix}.
        </Alert>
      </Snackbar>
    );
  }

  // draftStatus === 'available': an explicit link is shown; the saved draft is only offered.
  return (
    <Snackbar open anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
      <Alert
        severity="info"
        onClose={dismissDraftBanner}
        action={
          <>
            <Button color="inherit" size="small" onClick={restoreAvailableDraft}>
              Restore
            </Button>
            <Button color="inherit" size="small" onClick={discardDraft}>
              Discard
            </Button>
          </>
        }
      >
        You have an unsaved draft{suffix}. Restore it or keep the current template.
      </Alert>
    </Snackbar>
  );
}
