import React from 'react';

import { Box, Typography } from '@mui/material';

import { EDITOR_REGISTRY } from '../../../documents/blocks/registry';
import { TEditorBlock } from '../../../documents/editor/core';
import { setDocument, useDocument, useSelectedBlockId } from '../../../documents/editor/EditorContext';

function renderMessage(val: string) {
  return (
    <Box sx={{ m: 3, p: 1, border: '1px dashed', borderColor: 'divider' }}>
      <Typography color="text.secondary">{val}</Typography>
    </Box>
  );
}

export default function ConfigurationPanel() {
  const document = useDocument();
  const selectedBlockId = useSelectedBlockId();

  if (!selectedBlockId) {
    return renderMessage('Click on a block to inspect.');
  }
  const block = document[selectedBlockId];
  if (!block) {
    return renderMessage(`Block with id ${selectedBlockId} was not found. Click on a block to reset.`);
  }

  const { data, type } = block;
  const setBlock = (conf: TEditorBlock) => setDocument({ [selectedBlockId]: conf });

  // Localized cast bridges the discriminated-union narrowing: `type` and `data` come from the
  // same block, so the panel for `type` always accepts `data`.
  const SidebarPanel = EDITOR_REGISTRY[type].SidebarPanel as unknown as React.ComponentType<{
    data: unknown;
    setData: (v: unknown) => void;
  }>;

  return (
    <SidebarPanel
      key={selectedBlockId}
      data={data}
      setData={(updated) => setBlock({ type, data: updated } as TEditorBlock)}
    />
  );
}
