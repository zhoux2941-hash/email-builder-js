import { blockRegistry } from '../../../blockRegistry';
import { TEditorBlock, TEditorConfiguration } from '../../editor/core';

type TResult = {
  document: TEditorConfiguration;
  blockId: string;
};

function cloneChildrenIds(document: TEditorConfiguration, blockIds: string[]): string[] {
  return blockIds.map((blockId) => {
    const newBlock = cloneBlock(document, blockId);
    const newBlockId = `block-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    document[newBlockId] = newBlock;
    return newBlockId;
  });
}

function cloneBlock(document: TEditorConfiguration, blockId: string): TEditorBlock {
  const clone = structuredClone(document[blockId]);
  const type = clone.type;

  if (!blockRegistry.has(type)) {
    throw new Error(`Unknown block type: ${String(type)}`);
  }

  const meta = blockRegistry.get(type);

  switch (meta.cloneBehavior) {
    case 'forbidden':
      throw new Error(`Cloning ${type} blocks is not supported.`);

    case 'simple':
      // All leaf blocks: just deep-clone. No enumeration needed.
      return clone;

    case 'container':
      // Container blocks need recursive child cloning.
      // Each container has a different children structure.
      switch (type) {
        case 'Container':
          if (clone.data?.props?.childrenIds) {
            clone.data.props.childrenIds = cloneChildrenIds(document, clone.data.props.childrenIds);
          }
          return clone;
        case 'ColumnsContainer':
          if (clone.data?.props?.columns) {
            clone.data.props.columns[0].childrenIds = cloneChildrenIds(document, clone.data.props.columns[0].childrenIds);
            clone.data.props.columns[1].childrenIds = cloneChildrenIds(document, clone.data.props.columns[1].childrenIds);
            clone.data.props.columns[2].childrenIds = cloneChildrenIds(document, clone.data.props.columns[2].childrenIds);
          }
          return clone;
        default:
          throw new Error(`Unhandled container block type: ${String(type)}`);
      }
  }
}

export default function cloneDocumentBlock(originalDocument: TEditorConfiguration, originalBlockId: string): TResult {
  const document = { ...originalDocument };
  const blockId = `block-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  document[blockId] = cloneBlock(document, originalBlockId);
  return {
    document,
    blockId,
  };
}
