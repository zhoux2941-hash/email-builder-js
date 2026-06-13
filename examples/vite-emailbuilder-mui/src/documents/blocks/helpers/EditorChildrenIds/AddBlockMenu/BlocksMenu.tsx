import React, { useEffect, useMemo, useRef, useState } from 'react';

import { Box, Popover, TextField, Typography } from '@mui/material';

import { TEditorBlock } from '../../../../editor/core';

import BlockButton from './BlockButton';
import { BUTTONS } from './buttons';

type BlocksMenuProps = {
  anchorEl: HTMLElement | null;
  setAnchorEl: (v: HTMLElement | null) => void;
  onSelect: (block: TEditorBlock) => void;
};

export default function BlocksMenu({ anchorEl, setAnchorEl, onSelect }: BlocksMenuProps) {
  const open = Boolean(anchorEl);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return BUTTONS;
    }
    return BUTTONS.filter(({ label }) => label.toLowerCase().includes(q));
  }, [query]);

  // Reset the palette every time it opens, and move focus to the search field.
  useEffect(() => {
    if (!open) {
      return;
    }
    setQuery('');
    setHighlightedIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(id);
  }, [open]);

  const close = () => setAnchorEl(null);

  const handleSelect = (block: TEditorBlock) => {
    onSelect(block);
    close();
  };

  const handleKeyDown = (ev: React.KeyboardEvent<HTMLDivElement>) => {
    switch (ev.key) {
      case 'ArrowDown':
        ev.preventDefault();
        ev.stopPropagation();
        if (filtered.length > 0) {
          setHighlightedIndex((i) => (i + 1) % filtered.length);
        }
        break;
      case 'ArrowUp':
        ev.preventDefault();
        ev.stopPropagation();
        if (filtered.length > 0) {
          setHighlightedIndex((i) => (i - 1 + filtered.length) % filtered.length);
        }
        break;
      case 'Enter': {
        ev.preventDefault();
        ev.stopPropagation();
        const item = filtered[highlightedIndex];
        if (item) {
          handleSelect(item.block());
        }
        break;
      }
      case 'Escape':
        ev.preventDefault();
        ev.stopPropagation();
        close();
        break;
      default:
        break;
    }
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={close}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      transformOrigin={{ vertical: 'top', horizontal: 'center' }}
      PaperProps={{ sx: { width: 260 } }}
    >
      <Box sx={{ p: 1 }}>
        <TextField
          inputRef={inputRef}
          autoFocus
          fullWidth
          size="small"
          placeholder="Search blocks"
          value={query}
          onChange={(ev) => {
            setQuery(ev.target.value);
            setHighlightedIndex(0);
          }}
          onKeyDown={handleKeyDown}
        />
      </Box>
      <Box sx={{ maxHeight: 320, overflowY: 'auto', pb: 1 }}>
        {filtered.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ px: 2, py: 1 }}>
            No blocks found
          </Typography>
        ) : (
          filtered.map((item, i) => (
            <BlockButton
              key={item.label}
              label={item.label}
              icon={item.icon}
              selected={i === highlightedIndex}
              onClick={() => handleSelect(item.block())}
              onMouseEnter={() => setHighlightedIndex(i)}
            />
          ))
        )}
      </Box>
    </Popover>
  );
}
