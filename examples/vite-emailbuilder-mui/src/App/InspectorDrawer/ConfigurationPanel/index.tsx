import React from 'react';

import { Box, Typography } from '@mui/material';

import { blockRegistry, TEditorBlock } from '../../../blockRegistry';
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

  const setBlock = (conf: TEditorBlock) => setDocument({ [selectedBlockId]: conf });
  const { data, type } = block;

  if (!blockRegistry.has(type)) {
    return <pre>{JSON.stringify(block, null, '  ')}</pre>;
  }

  const meta = blockRegistry.get(type);
  if (!meta.inspectorPanel) {
    return <pre>{JSON.stringify(block, null, '  ')}</pre>;
  }

  const PanelComponent = meta.inspectorPanel;
  return (
    <PanelComponent
      key={selectedBlockId}
      data={data}
      setData={(data) => setBlock({ type, data } as TEditorBlock)}
    />
  );
}
