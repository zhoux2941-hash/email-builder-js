import React from 'react';

import { FileDownloadOutlined } from '@mui/icons-material';

import { useDocument } from '../../documents/editor/EditorContext';

import ExportMenu, { ExportFormat } from './ExportMenu';
import { getFormattedHtml, getFormattedJson } from './helper/documentToString';
import downloadFile from './helper/downloadFile';

export default function DownloadMenu() {
  const document = useDocument();

  const onSelect = async (format: ExportFormat) => {
    if (format === 'json') {
      const content = await getFormattedJson(document);
      downloadFile('emailTemplate.json', 'application/json', content);
    } else {
      const content = await getFormattedHtml(document);
      downloadFile('emailTemplate.html', 'text/html', content);
    }
  };

  return <ExportMenu title="Download" icon={<FileDownloadOutlined fontSize="small" />} onSelect={onSelect} />;
}
