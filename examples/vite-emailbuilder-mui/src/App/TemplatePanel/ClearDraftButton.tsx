import React, { useState } from 'react';

import { DeleteOutline } from '@mui/icons-material';
import { IconButton, Snackbar, Tooltip } from '@mui/material';

import { clearDraft } from '../../documents/editor/draft';

export default function ClearDraftButton() {
  const [message, setMessage] = useState<string | null>(null);

  const onClick = () => {
    clearDraft();
    setMessage('Draft cleared.');
  };

  return (
    <>
      <IconButton onClick={onClick}>
        <Tooltip title="Clear saved draft">
          <DeleteOutline fontSize="small" />
        </Tooltip>
      </IconButton>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={message !== null}
        onClose={() => setMessage(null)}
        message={message}
        autoHideDuration={3000}
      />
    </>
  );
}
