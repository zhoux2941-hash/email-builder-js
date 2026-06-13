/**
 * Pure formatting helpers – they produce the exact strings that the
 * HighlightedCodePanel displays (after Prettier, before highlight.js).
 *
 * The Prettier options MUST stay in sync with ./highlighters.tsx so that
 * the content a user copies / downloads matches what they see in the panel.
 */

import prettierPluginBabel from 'prettier/plugins/babel';
import prettierPluginEstree from 'prettier/plugins/estree';
import prettierPluginHtml from 'prettier/plugins/html';
import { format } from 'prettier/standalone';

/** Format a JSON string the same way JsonPanel / highlighters.json does. */
export async function formatJsonContent(raw: string): Promise<string> {
  return format(raw, {
    parser: 'json',
    printWidth: 0,
    trailingComma: 'all',
    plugins: [prettierPluginBabel, prettierPluginEstree],
  });
}

/** Format an HTML string the same way HtmlPanel / highlighters.html does. */
export async function formatHtmlContent(raw: string): Promise<string> {
  return format(raw, {
    parser: 'html',
    plugins: [prettierPluginHtml],
  });
}
