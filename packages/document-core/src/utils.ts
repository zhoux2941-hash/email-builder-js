import React from 'react';
import { z } from 'zod';

export type BaseZodDictionary = { [name: string]: z.AnyZodObject };
export type DocumentBlocksDictionary<T extends BaseZodDictionary> = {
  [K in keyof T]: {
    schema: T[K];
    Component: (props: z.infer<T[K]>) => JSX.Element;
  };
};

export type BlockConfiguration<T extends BaseZodDictionary> = {
  [TType in keyof T]: {
    type: TType;
    data: z.infer<T[TType]>;
  };
}[keyof T];

/**
 * How a block should be cloned.
 * - 'simple': leaf block, structuredClone directly
 * - 'container': has childrenIds needing recursive cloning
 * - 'forbidden': cannot be cloned (e.g., root EmailLayout)
 */
export type CloneBehavior = 'simple' | 'container' | 'forbidden';

/**
 * Complete metadata for a single block type.
 * @typeParam S - The Zod schema for this block's data.
 */
export type BlockMetadata<S extends z.AnyZodObject = z.AnyZodObject> = {
  /** Zod schema for the block's data payload. */
  schema: S;
  /** React component for the editor canvas. */
  editorComponent: (props: z.infer<S>) => JSX.Element;
  /** Inspector sidebar panel. If omitted, the inspector shows raw JSON. */
  inspectorPanel?: (props: {
    data: z.infer<S>;
    setData: (data: z.infer<S>) => void;
  }) => JSX.Element;
  /** Add-block menu entry. If omitted, block does not appear in the menu. */
  menu?: {
    label: string;
    icon: React.ReactNode;
    defaultData: () => z.infer<S>;
  };
  /** How the clone system should handle this block. */
  cloneBehavior: CloneBehavior;
};

/** Map of block type names to their metadata. Parameterised by the schema dictionary. */
export type BlockMetadataMap<T extends BaseZodDictionary = BaseZodDictionary> = {
  [K in keyof T]: BlockMetadata<T[K]>;
};

export class BlockNotFoundError extends Error {
  blockId: string;
  constructor(blockId: string) {
    super('Could not find a block with the given blockId');
    this.blockId = blockId;
  }
}
