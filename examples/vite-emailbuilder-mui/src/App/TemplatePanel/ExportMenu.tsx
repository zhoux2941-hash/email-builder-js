import React, { useState } from 'react';

import { CodeOutlined, DataObjectOutlined } from '@mui/icons-material';
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip } from '@mui/material';

export type ExportFormat = 'json' | 'html';

type ExportMenuProps = {
  title: string;
  icon: React.ReactNode;
  onSelect: (format: ExportFormat) => void;
};

// Small reusable icon button that opens a menu offering the two template output
// formats (JSON / HTML). The actual copy/download behavior is supplied by the
// caller through onSelect, so both CopyMenu and DownloadMenu can share this UI.
export default function ExportMenu({ title, icon, onSelect }: ExportMenuProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleSelect = (format: ExportFormat) => {
    setAnchorEl(null);
    onSelect(format);
  };

  return (
    <>
      <Tooltip title={title}>
        <IconButton onClick={(ev) => setAnchorEl(ev.currentTarget)}>{icon}</IconButton>
      </Tooltip>
      <Menu anchorEl={anchorEl} open={anchorEl !== null} onClose={() => setAnchorEl(null)}>
        <MenuItem onClick={() => handleSelect('json')}>
          <ListItemIcon>
            <DataObjectOutlined fontSize="small" />
          </ListItemIcon>
          <ListItemText>JSON</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleSelect('html')}>
          <ListItemIcon>
            <CodeOutlined fontSize="small" />
          </ListItemIcon>
          <ListItemText>HTML</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
}
