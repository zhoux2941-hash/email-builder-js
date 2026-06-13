import React, { useEffect, useState } from 'react';

import { Box, List, Menu, TextField, Typography } from '@mui/material';

import { TEditorBlock } from '../../../../editor/core';

import BlockListItem from './BlockListItem';
import { BLOCK_REGISTRY } from './blockRegistry';
import { filterBlockEntries } from './blockSearch';
import useBlockPaletteKeyboard from './useBlockPaletteKeyboard';

type BlockPaletteProps = {
  anchorEl: HTMLElement | null;
  setAnchorEl: (v: HTMLElement | null) => void;
  onSelect: (block: TEditorBlock) => void;
};

export default function BlockPalette({ anchorEl, setAnchorEl, onSelect }: BlockPaletteProps) {
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (anchorEl !== null) {
      setSearchQuery('');
    }
  }, [anchorEl]);

  const filteredBlocks = filterBlockEntries(BLOCK_REGISTRY, searchQuery);

  const handleSelect = (entry: (typeof BLOCK_REGISTRY)[number]) => {
    onSelect(entry.createDefaultBlock());
    setAnchorEl(null);
  };

  const { activeIndex, setActiveIndex, onKeyDown } = useBlockPaletteKeyboard({
    items: filteredBlocks,
    onSelect: handleSelect,
    onClose: () => setAnchorEl(null),
  });

  if (anchorEl === null) {
    return null;
  }

  return (
    <Menu
      open
      anchorEl={anchorEl}
      onClose={() => setAnchorEl(null)}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      transformOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Box sx={{ p: 1, width: 280 }}>
        <TextField
          autoFocus
          fullWidth
          size="small"
          variant="outlined"
          placeholder="Search blocks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={onKeyDown}
          sx={{ mb: 1 }}
        />
        <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
          {filteredBlocks.length > 0 ? (
            <List disablePadding>
              {filteredBlocks.map((entry, index) => (
                <BlockListItem
                  key={entry.id}
                  label={entry.label}
                  icon={entry.icon}
                  active={index === activeIndex}
                  onClick={() => handleSelect(entry)}
                  onMouseEnter={() => setActiveIndex(index)}
                />
              ))}
            </List>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
              No blocks found
            </Typography>
          )}
        </Box>
      </Box>
    </Menu>
  );
}
