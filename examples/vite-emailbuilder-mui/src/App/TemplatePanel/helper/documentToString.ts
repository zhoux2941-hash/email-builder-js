import { renderToStaticMarkup } from '@usewaypoint/email-builder';

import { TEditorConfiguration } from '../../../documents/editor/core';

import { formatHtml, formatJson } from './highlighters';

// These builders are the single source of truth for the textual representation
// of the current template. JsonPanel/HtmlPanel render the *raw* output (and then
// highlight it), while the copy/download buttons reuse the *formatted* output.
// Both go through the exact same prettier/renderToStaticMarkup chain, so what the
// user sees in a panel is always identical to what gets copied or downloaded.

export function getRawJson(document: TEditorConfiguration): string {
  return JSON.stringify(document, null, '  ');
}

export function getRawHtml(document: TEditorConfiguration): string {
  return renderToStaticMarkup(document, { rootBlockId: 'root' });
}

export function getFormattedJson(document: TEditorConfiguration): Promise<string> {
  return formatJson(getRawJson(document));
}

export function getFormattedHtml(document: TEditorConfiguration): Promise<string> {
  return formatHtml(getRawHtml(document));
}
