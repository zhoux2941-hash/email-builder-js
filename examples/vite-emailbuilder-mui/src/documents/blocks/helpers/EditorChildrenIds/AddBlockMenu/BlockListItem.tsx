import React from 'react';

import { ListItemButton, ListItemIcon, ListItemText } from '@mui/material';

type BlockListItemProps = {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
};

export default function BlockListItem({ label, icon, active, onClick, onMouseEnter }: BlockListItemProps) {
  return (
    <ListItemButton selected={active} onClick={onClick} onMouseEnter={onMouseEnter} sx={{ py: 0.75, px: 1.5 }}>
      <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>{icon}</ListItemIcon>
      <ListItemText primary={label} primaryTypographyProps={{ variant: 'body2' }} />
    </ListItemButton>
  );
}
