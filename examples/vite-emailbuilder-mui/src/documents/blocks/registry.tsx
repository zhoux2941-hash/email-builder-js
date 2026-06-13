import React from 'react';
import { z } from 'zod';

import {
  AccountCircleOutlined,
  Crop32Outlined,
  HMobiledataOutlined,
  HorizontalRuleOutlined,
  HtmlOutlined,
  ImageOutlined,
  LibraryAddOutlined,
  NotesOutlined,
  SmartButtonOutlined,
  ViewColumnOutlined,
} from '@mui/icons-material';
import { Avatar, AvatarPropsSchema } from '@usewaypoint/block-avatar';
import { Button, ButtonPropsSchema } from '@usewaypoint/block-button';
import { Divider, DividerPropsSchema } from '@usewaypoint/block-divider';
import { Heading, HeadingPropsSchema } from '@usewaypoint/block-heading';
import { Html, HtmlPropsSchema } from '@usewaypoint/block-html';
import { Image, ImagePropsSchema } from '@usewaypoint/block-image';
import { Spacer, SpacerPropsSchema } from '@usewaypoint/block-spacer';
import { Text, TextPropsSchema } from '@usewaypoint/block-text';

import AvatarSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/AvatarSidebarPanel';
import ButtonSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/ButtonSidebarPanel';
import ColumnsContainerSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/ColumnsContainerSidebarPanel';
import ContainerSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/ContainerSidebarPanel';
import DividerSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/DividerSidebarPanel';
import EmailLayoutSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/EmailLayoutSidebarPanel';
import HeadingSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/HeadingSidebarPanel';
import HtmlSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/HtmlSidebarPanel';
import ImageSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/ImageSidebarPanel';
import SpacerSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/SpacerSidebarPanel';
import TextSidebarPanel from '../../App/InspectorDrawer/ConfigurationPanel/input-panels/TextSidebarPanel';

import ColumnsContainerEditor from './ColumnsContainer/ColumnsContainerEditor';
import ColumnsContainerPropsSchema from './ColumnsContainer/ColumnsContainerPropsSchema';
import ContainerEditor from './Container/ContainerEditor';
import ContainerPropsSchema from './Container/ContainerPropsSchema';
import EmailLayoutEditor from './EmailLayout/EmailLayoutEditor';
import EmailLayoutPropsSchema from './EmailLayout/EmailLayoutPropsSchema';

/**
 * Single source of truth describing every block available in the playground.
 *
 * Each entry bundles the four concerns that previously had to be edited separately
 * when adding a block: the zod schema, the editor component, the inspector panel,
 * and the add-block menu metadata. The editor dictionary (documents/editor/core),
 * the inspector router (ConfigurationPanel) and the add-block menu (AddBlockMenu/buttons)
 * are all derived from this map.
 *
 * NOTE: the reader lives in the published @usewaypoint/email-builder package and is
 * consumed as a black box (preview/HTML), so it intentionally stays out of this registry.
 */
export type BlockMetadata<S extends z.AnyZodObject = z.AnyZodObject> = {
  /** zod schema for the block's `data`. */
  schema: S;
  /** Inner editor component; wrapped in EditorBlockWrapper unless `wrapper` is false. */
  Editor: React.ComponentType<z.infer<S>>;
  /** Defaults to true. Set false for blocks that render their own chrome (EmailLayout). */
  wrapper?: boolean;
  /** Right-hand inspector panel. */
  SidebarPanel: React.ComponentType<{ data: z.infer<S>; setData: (v: z.infer<S>) => void }>;
  /** Add-block menu metadata. Omit to make the block non-insertable (EmailLayout). */
  addBlock?: {
    label: string;
    icon: React.ReactNode;
    defaultData: () => z.infer<S>;
  };
};

/** Identity helper that captures each entry's schema type while keeping the map precisely typed. */
function defineBlock<S extends z.AnyZodObject>(metadata: BlockMetadata<S>): BlockMetadata<S> {
  return metadata;
}

function ImageEditor(data: z.infer<typeof ImagePropsSchema>) {
  const props = {
    ...data,
    props: {
      ...data.props,
      url: data.props?.url ?? 'https://placehold.co/600x400@2x/F8F8F8/CCC?text=Your%20image',
    },
  };
  return <Image {...props} />;
}

/**
 * Ordered by the add-block menu's display order. Object insertion order is preserved by
 * `Object.entries`, so this determines the menu order. EmailLayout is last and non-insertable.
 */
export const EDITOR_REGISTRY = {
  Heading: defineBlock({
    schema: HeadingPropsSchema,
    Editor: Heading,
    SidebarPanel: HeadingSidebarPanel,
    addBlock: {
      label: 'Heading',
      icon: <HMobiledataOutlined />,
      defaultData: () => ({
        props: { text: 'Hello friend' },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
  }),
  Text: defineBlock({
    schema: TextPropsSchema,
    Editor: Text,
    SidebarPanel: TextSidebarPanel,
    addBlock: {
      label: 'Text',
      icon: <NotesOutlined />,
      defaultData: (): z.infer<typeof TextPropsSchema> => ({
        props: { text: 'My new text block' },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 }, fontWeight: 'normal' },
      }),
    },
  }),
  Button: defineBlock({
    schema: ButtonPropsSchema,
    Editor: Button,
    SidebarPanel: ButtonSidebarPanel,
    addBlock: {
      label: 'Button',
      icon: <SmartButtonOutlined />,
      defaultData: () => ({
        props: { text: 'Button', url: 'https://www.usewaypoint.com' },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
  }),
  Image: defineBlock({
    schema: ImagePropsSchema,
    Editor: ImageEditor,
    SidebarPanel: ImageSidebarPanel,
    addBlock: {
      label: 'Image',
      icon: <ImageOutlined />,
      defaultData: (): z.infer<typeof ImagePropsSchema> => ({
        props: {
          url: 'https://assets.usewaypoint.com/sample-image.jpg',
          alt: 'Sample product',
          contentAlignment: 'middle',
          linkHref: null,
        },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
  }),
  Avatar: defineBlock({
    schema: AvatarPropsSchema,
    Editor: Avatar,
    SidebarPanel: AvatarSidebarPanel,
    addBlock: {
      label: 'Avatar',
      icon: <AccountCircleOutlined />,
      defaultData: (): z.infer<typeof AvatarPropsSchema> => ({
        props: { imageUrl: 'https://ui-avatars.com/api/?size=128', shape: 'circle' },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
  }),
  Divider: defineBlock({
    schema: DividerPropsSchema,
    Editor: Divider,
    SidebarPanel: DividerSidebarPanel,
    addBlock: {
      label: 'Divider',
      icon: <HorizontalRuleOutlined />,
      defaultData: () => ({
        style: { padding: { top: 16, right: 0, bottom: 16, left: 0 } },
        props: { lineColor: '#CCCCCC' },
      }),
    },
  }),
  Spacer: defineBlock({
    schema: SpacerPropsSchema,
    Editor: Spacer,
    SidebarPanel: SpacerSidebarPanel,
    addBlock: {
      label: 'Spacer',
      icon: <Crop32Outlined />,
      defaultData: () => ({}),
    },
  }),
  Html: defineBlock({
    schema: HtmlPropsSchema,
    Editor: Html,
    SidebarPanel: HtmlSidebarPanel,
    addBlock: {
      label: 'Html',
      icon: <HtmlOutlined />,
      defaultData: () => ({
        props: { contents: '<strong>Hello world</strong>' },
        style: { fontSize: 16, textAlign: null, padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
  }),
  ColumnsContainer: defineBlock({
    schema: ColumnsContainerPropsSchema,
    Editor: ColumnsContainerEditor,
    SidebarPanel: ColumnsContainerSidebarPanel,
    addBlock: {
      label: 'Columns',
      icon: <ViewColumnOutlined />,
      defaultData: (): z.infer<typeof ColumnsContainerPropsSchema> => ({
        props: {
          columnsGap: 16,
          columnsCount: 3,
          columns: [{ childrenIds: [] }, { childrenIds: [] }, { childrenIds: [] }],
        },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
  }),
  Container: defineBlock({
    schema: ContainerPropsSchema,
    Editor: ContainerEditor,
    SidebarPanel: ContainerSidebarPanel,
    addBlock: {
      label: 'Container',
      icon: <LibraryAddOutlined />,
      defaultData: () => ({
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
  }),
  EmailLayout: defineBlock({
    schema: EmailLayoutPropsSchema,
    Editor: EmailLayoutEditor,
    wrapper: false,
    SidebarPanel: EmailLayoutSidebarPanel,
  }),
};

export type BlockType = keyof typeof EDITOR_REGISTRY;
