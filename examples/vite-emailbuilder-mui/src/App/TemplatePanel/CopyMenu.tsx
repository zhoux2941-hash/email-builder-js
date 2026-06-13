import React, { useState } from 'react';

import { ContentCopyOutlined } from '@mui/icons-material';
import { Snackbar } from '@mui/material';

import { useDocument } from '../../documents/editor/EditorContext';

import ExportMenu, { ExportFormat } from './ExportMenu';
import copyToClipboard from './helper/copyToClipboard';
import { getFormattedHtml, getFormattedJson } from './helper/documentToString';

export default function CopyMenu() {
  const document = useDocument();
  const [message, setMessage] = useState<string | null>(null);

  const onSelect = async (format: ExportFormat) => {
    const label = format === 'json' ? 'JSON' : 'HTML';
    try {
      const content = format === 'json' ? await getFormattedJson(document) : await getFormattedHtml(document);
      const copied = await copyToClipboard(content);
      if (copied) {
        setMessage(`Copied ${label} to clipboard.`);
      } else {
        setMessage(`Could not copy ${label} to the clipboard.`);
      }
    } catch {
      setMessage(`Could not copy ${label} to the clipboard.`);
    }
  };

  return (
    <>
      <ExportMenu title="Copy" icon={<ContentCopyOutlined fontSize="small" />} onSelect={onSelect} />
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={message !== null}
        autoHideDuration={3000}
        onClose={() => setMessage(null)}
        message={message}
      />
    </>
  );
}
