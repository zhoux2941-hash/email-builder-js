import React from 'react';

import { DeleteOutlineOutlined } from '@mui/icons-material';
import { IconButton, Tooltip } from '@mui/material';

import { discardDraft, useHasDraft } from '../../documents/editor/EditorContext';

export default function DiscardDraftButton() {
  const hasDraft = useHasDraft();
  return (
    <Tooltip title={hasDraft ? 'Discard saved draft' : 'No saved draft'}>
      <span>
        <IconButton disabled={!hasDraft} onClick={discardDraft}>
          <DeleteOutlineOutlined fontSize="small" />
        </IconButton>
      </span>
    </Tooltip>
  );
}
