import React from 'react';

import { ListItemIcon, MenuItem, Typography } from '@mui/material';

type BlockMenuItemButtonProps = {
  label: string;
  icon: React.ReactNode;
  selected?: boolean;
  onClick: () => void;
  onMouseEnter?: () => void;
};

export default function BlockMenuItemButton({
  label,
  icon,
  selected,
  onClick,
  onMouseEnter,
}: BlockMenuItemButtonProps) {
  return (
    <MenuItem
      selected={selected}
      onMouseEnter={onMouseEnter}
      onClick={(ev) => {
        ev.stopPropagation();
        onClick();
      }}
    >
      <ListItemIcon>{icon}</ListItemIcon>
      <Typography variant="body2">{label}</Typography>
    </MenuItem>
  );
}
