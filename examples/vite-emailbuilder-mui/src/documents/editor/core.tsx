import React from 'react';
import { z } from 'zod';

import {
  buildBlockComponent,
  buildBlockConfigurationDictionary,
  buildBlockConfigurationSchema,
} from '@usewaypoint/document-core';

import EditorBlockWrapper from '../blocks/helpers/block-wrappers/EditorBlockWrapper';
import { BlockMetadata, BlockType, EDITOR_REGISTRY } from '../blocks/registry';

function wrapEditor<P extends object>(Editor: React.ComponentType<P>): React.ComponentType<P> {
  return function WrappedEditor(props: P) {
    return <EditorBlockWrapper>{React.createElement(Editor, props)}</EditorBlockWrapper>;
  };
}

type EditorDictionary = {
  [K in BlockType]: {
    schema: (typeof EDITOR_REGISTRY)[K]['schema'];
    Component: (props: z.infer<(typeof EDITOR_REGISTRY)[K]['schema']>) => JSX.Element;
  };
};

const EDITOR_DICTIONARY = buildBlockConfigurationDictionary(
  Object.fromEntries(
    (Object.entries(EDITOR_REGISTRY) as [BlockType, BlockMetadata][]).map(([type, meta]) => [
      type,
      {
        schema: meta.schema,
        Component: meta.wrapper === false ? meta.Editor : wrapEditor(meta.Editor),
      },
    ])
  ) as EditorDictionary
);

export const EditorBlock = buildBlockComponent(EDITOR_DICTIONARY);
export const EditorBlockSchema = buildBlockConfigurationSchema(EDITOR_DICTIONARY);
export const EditorConfigurationSchema = z.record(z.string(), EditorBlockSchema);

export type TEditorBlock = z.infer<typeof EditorBlockSchema>;
export type TEditorConfiguration = Record<string, TEditorBlock>;
