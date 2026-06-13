import { blockRegistry, TEditorBlock } from '../../../../../blockRegistry';

type TButtonProps = {
  label: string;
  icon: JSX.Element;
  block: () => TEditorBlock;
};

export const BUTTONS: TButtonProps[] = blockRegistry
  .getBlockTypes()
  .filter((type) => {
    const meta = blockRegistry.get(type);
    return meta.menu !== undefined;
  })
  .map((type) => {
    const meta = blockRegistry.get(type);
    return {
      label: meta.menu!.label,
      icon: meta.menu!.icon as JSX.Element,
      block: (): TEditorBlock =>
        ({
          type,
          data: meta.menu!.defaultData(),
        }) as TEditorBlock,
    };
  });
