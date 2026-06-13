import {
  buildBlockComponent,
  buildBlockConfigurationSchema,
} from '@usewaypoint/document-core';
import { z } from 'zod';

import { blockRegistry } from '../../blockRegistry';

const EDITOR_DICTIONARY = blockRegistry.getEditorDictionary();

export const EditorBlock = buildBlockComponent(EDITOR_DICTIONARY);
export const EditorBlockSchema = buildBlockConfigurationSchema(EDITOR_DICTIONARY);
export const EditorConfigurationSchema = z.record(z.string(), EditorBlockSchema);

export type TEditorBlock = z.infer<typeof EditorBlockSchema>;
export type TEditorConfiguration = Record<string, TEditorBlock>;
