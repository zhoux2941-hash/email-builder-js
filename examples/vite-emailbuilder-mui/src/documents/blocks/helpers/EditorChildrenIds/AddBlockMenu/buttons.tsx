import type { ReactNode } from 'react';

import { TEditorBlock } from '../../../../editor/core';
import { EDITOR_REGISTRY } from '../../../registry';

type TButtonProps = {
  label: string;
  icon: ReactNode;
  block: () => TEditorBlock;
};

export const BUTTONS: TButtonProps[] = Object.entries(EDITOR_REGISTRY)
  .filter(([, meta]) => meta.addBlock)
  .map(([type, meta]) => ({
    label: meta.addBlock!.label,
    icon: meta.addBlock!.icon,
    block: () => ({ type, data: meta.addBlock!.defaultData() }) as TEditorBlock,
  }));
