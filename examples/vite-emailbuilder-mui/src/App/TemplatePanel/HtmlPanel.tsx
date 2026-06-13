import React, { useMemo } from 'react';

import { useDocument } from '../../documents/editor/EditorContext';

import { getRawHtml } from './helper/documentToString';
import HighlightedCodePanel from './helper/HighlightedCodePanel';

export default function HtmlPanel() {
  const document = useDocument();
  const code = useMemo(() => getRawHtml(document), [document]);
  return <HighlightedCodePanel type="html" value={code} />;
}
