import hljs from 'highlight.js';
import jsonHighlighter from 'highlight.js/lib/languages/json';
import xmlHighlighter from 'highlight.js/lib/languages/xml';
import prettierPluginBabel from 'prettier/plugins/babel';
import prettierPluginEstree from 'prettier/plugins/estree';
import prettierPluginHtml from 'prettier/plugins/html';
import { format } from 'prettier/standalone';

hljs.registerLanguage('json', jsonHighlighter);
hljs.registerLanguage('html', xmlHighlighter);

export function formatHtml(value: string): Promise<string> {
  return format(value, {
    parser: 'html',
    plugins: [prettierPluginHtml],
  });
}

export function formatJson(value: string): Promise<string> {
  return format(value, {
    parser: 'json',
    printWidth: 0,
    trailingComma: 'all',
    plugins: [prettierPluginBabel, prettierPluginEstree],
  });
}

export async function html(value: string): Promise<string> {
  const prettyValue = await formatHtml(value);
  return hljs.highlight(prettyValue, { language: 'html' }).value;
}

export async function json(value: string): Promise<string> {
  const prettyValue = await formatJson(value);
  return hljs.highlight(prettyValue, { language: 'javascript' }).value;
}
