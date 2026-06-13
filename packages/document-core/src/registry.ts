import { z } from 'zod';

import { BaseZodDictionary, BlockMetadata, BlockMetadataMap, DocumentBlocksDictionary } from './utils';

/**
 * A registry holding block metadata. Can derive dictionaries/schemas
 * for use with document-core's buildBlockComponent and
 * buildBlockConfigurationSchema.
 *
 * @typeParam T - The Zod schema dictionary (maps block type name → Zod schema).
 */
export interface BlockRegistry<T extends BaseZodDictionary> {
  /** Get metadata for a specific block type. Throws if not registered. */
  get<K extends keyof T & string>(type: K): BlockMetadata<T[K]>;
  /** Type guard: check if a block type is registered. */
  has(type: string): type is keyof T & string;
  /** Get all registered block type names. */
  getBlockTypes(): (keyof T & string)[];
  /**
   * Build a DocumentBlocksDictionary from the registry.
   * Extracts { schema, Component: editorComponent } from each block.
   */
  getEditorDictionary(): DocumentBlocksDictionary<T>;
}

/**
 * Factory function to create a typed BlockRegistry.
 * TypeScript infers the schema dictionary T from the argument,
 * providing contextual typing for editorComponent and inspectorPanel callbacks.
 */
export function createBlockRegistry<T extends BaseZodDictionary>(
  metadataMap: BlockMetadataMap<T>
): BlockRegistry<T> {
  return {
    get<K extends keyof T & string>(type: K): BlockMetadata<T[K]> {
      const meta = metadataMap[type];
      if (!meta) {
        throw new Error(`Block type "${String(type)}" is not registered.`);
      }
      return meta;
    },

    has(type: string): type is keyof T & string {
      return type in metadataMap;
    },

    getBlockTypes(): (keyof T & string)[] {
      return Object.keys(metadataMap) as (keyof T & string)[];
    },

    getEditorDictionary(): DocumentBlocksDictionary<T> {
      const dict: Record<string, { schema: z.AnyZodObject; Component: (props: unknown) => JSX.Element }> = {};
      for (const [type, meta] of Object.entries(metadataMap)) {
        dict[type] = {
          schema: (meta as BlockMetadata).schema,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          Component: (meta as BlockMetadata).editorComponent as (props: any) => JSX.Element,
        };
      }
      return dict as unknown as DocumentBlocksDictionary<T>;
    },
  };
}
