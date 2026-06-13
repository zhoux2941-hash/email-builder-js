import React, { useCallback, useEffect, useMemo, useState } from 'react';

import { ContentCopyOutlined, FileDownloadOutlined } from '@mui/icons-material';
import { IconButton, Snackbar, Stack, Tooltip } from '@mui/material';
import { renderToStaticMarkup } from '@usewaypoint/email-builder';

import { useDocument } from '../../documents/editor/EditorContext';

import { copyToClipboard } from './helper/clipboard';
import { formatHtmlContent, formatJsonContent } from './helper/formatContent';

export default function ExportActions() {
  const document = useDocument();

  // Raw content — identical to what JsonPanel / HtmlPanel feed into the
  // highlighter, so there is a single source of truth for every export path.
  const rawJson = useMemo(() => JSON.stringify(document, null, '  '), [document]);
  const rawHtml = useMemo(
    () => renderToStaticMarkup(document, { rootBlockId: 'root' }),
    [document],
  );

  // Formatted content — the exact strings the code panels render (after
  // Prettier, before highlight.js).  Copied / downloaded content therefore
  // always matches what the user sees on screen.
  const [formattedJson, setFormattedJson] = useState<string | null>(null);
  const [formattedHtml, setFormattedHtml] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    formatJsonContent(rawJson).then((v) => {
      if (!cancelled) setFormattedJson(v);
    });
    return () => {
      cancelled = true;
    };
  }, [rawJson]);

  useEffect(() => {
    let cancelled = false;
    formatHtmlContent(rawHtml).then((v) => {
      if (!cancelled) setFormattedHtml(v);
    });
    return () => {
      cancelled = true;
    };
  }, [rawHtml]);

  const [message, setMessage] = useState<string | null>(null);

  const handleCopyJson = useCallback(async () => {
    if (formattedJson === null) return;
    const ok = await copyToClipboard(formattedJson);
    setMessage(ok ? 'JSON copied to clipboard' : 'Failed to copy JSON');
  }, [formattedJson]);

  const handleCopyHtml = useCallback(async () => {
    if (formattedHtml === null) return;
    const ok = await copyToClipboard(formattedHtml);
    setMessage(ok ? 'HTML copied to clipboard' : 'Failed to copy HTML');
  }, [formattedHtml]);

  const jsonDownloadHref = useMemo(
    () => (formattedJson !== null ? `data:application/json;charset=utf-8,${encodeURIComponent(formattedJson)}` : '#'),
    [formattedJson],
  );

  const htmlDownloadHref = useMemo(
    () => (formattedHtml !== null ? `data:text/html;charset=utf-8,${encodeURIComponent(formattedHtml)}` : '#'),
    [formattedHtml],
  );

  const ready = formattedJson !== null && formattedHtml !== null;

  return (
    <>
      <Stack direction="row" spacing={0.5} alignItems="center">
        {/* Copy JSON */}
        <Tooltip title={ready ? 'Copy JSON' : 'Preparing…'}>
          <span>
            <IconButton onClick={handleCopyJson} disabled={!ready}>
              <ContentCopyOutlined fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>

        {/* Download JSON */}
        <Tooltip title={ready ? 'Download JSON' : 'Preparing…'}>
          <span>
            <IconButton
              href={jsonDownloadHref}
              download="emailTemplate.json"
              disabled={!ready}
            >
              <FileDownloadOutlined fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>

        {/* Copy HTML */}
        <Tooltip title={ready ? 'Copy HTML' : 'Preparing…'}>
          <span>
            <IconButton onClick={handleCopyHtml} disabled={!ready}>
              <ContentCopyOutlined fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>

        {/* Download HTML */}
        <Tooltip title={ready ? 'Download HTML' : 'Preparing…'}>
          <span>
            <IconButton
              href={htmlDownloadHref}
              download="emailTemplate.html"
              disabled={!ready}
            >
              <FileDownloadOutlined fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      </Stack>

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
