import React, { useMemo } from 'react';

import { useDocument } from '../../documents/editor/EditorContext';

import { getRawJson } from './helper/documentToString';
import HighlightedCodePanel from './helper/HighlightedCodePanel';

export default function JsonPanel() {
  const document = useDocument();
  const code = useMemo(() => getRawJson(document), [document]);
  return <HighlightedCodePanel type="json" value={code} />;
}
