import React from 'react';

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
import { z } from 'zod';

import { Avatar, AvatarPropsSchema } from '@usewaypoint/block-avatar';
import { Button, ButtonPropsSchema } from '@usewaypoint/block-button';
import { Divider, DividerPropsSchema } from '@usewaypoint/block-divider';
import { Heading, HeadingPropsSchema } from '@usewaypoint/block-heading';
import { Html, HtmlPropsSchema } from '@usewaypoint/block-html';
import { Image, ImagePropsSchema } from '@usewaypoint/block-image';
import { Spacer, SpacerPropsSchema } from '@usewaypoint/block-spacer';
import { Text, TextPropsSchema } from '@usewaypoint/block-text';
import { buildBlockConfigurationSchema, createBlockRegistry } from '@usewaypoint/document-core';

// Sidebar panels
import AvatarSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/AvatarSidebarPanel';
import ButtonSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/ButtonSidebarPanel';
import ColumnsContainerSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/ColumnsContainerSidebarPanel';
import ContainerSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/ContainerSidebarPanel';
import DividerSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/DividerSidebarPanel';
import EmailLayoutSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/EmailLayoutSidebarPanel';
import HeadingSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/HeadingSidebarPanel';
import HtmlSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/HtmlSidebarPanel';
import ImageSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/ImageSidebarPanel';
import SpacerSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/SpacerSidebarPanel';
import TextSidebarPanel from './App/InspectorDrawer/ConfigurationPanel/input-panels/TextSidebarPanel';

// Editor-specific block components and schemas (containers have dedicated editors)
import ColumnsContainerEditor from './documents/blocks/ColumnsContainer/ColumnsContainerEditor';
import ColumnsContainerPropsSchema from './documents/blocks/ColumnsContainer/ColumnsContainerPropsSchema';
import ContainerEditor from './documents/blocks/Container/ContainerEditor';
import ContainerPropsSchema from './documents/blocks/Container/ContainerPropsSchema';
import EmailLayoutEditor from './documents/blocks/EmailLayout/EmailLayoutEditor';
import EmailLayoutPropsSchema from './documents/blocks/EmailLayout/EmailLayoutPropsSchema';
import EditorBlockWrapper from './documents/blocks/helpers/block-wrappers/EditorBlockWrapper';

// ---------------------------------------------------------------------------
// Block Registry — single source of truth for all block registrations.
//
// Adding a new leaf block only requires adding one entry here plus creating
// its SidebarPanel component. No changes needed in editor/core.tsx,
// ConfigurationPanel, buttons.tsx, or cloneDocumentBlock.ts.
//
// Registration order = add-block menu display order.
// ---------------------------------------------------------------------------

export const blockRegistry = createBlockRegistry({
  // ── Leaf blocks ──

  Heading: {
    schema: HeadingPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <Heading {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: HeadingSidebarPanel,
    menu: {
      label: 'Heading',
      icon: <HMobiledataOutlined />,
      defaultData: () => ({
        props: { text: 'Hello friend' },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
    cloneBehavior: 'simple' as const,
  },

  Text: {
    schema: TextPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <Text {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: TextSidebarPanel,
    menu: {
      label: 'Text',
      icon: <NotesOutlined />,
      defaultData: () => ({
        props: { text: 'My new text block' },
        style: {
          padding: { top: 16, bottom: 16, left: 24, right: 24 },
          fontWeight: 'normal' as const,
        },
      }),
    },
    cloneBehavior: 'simple' as const,
  },

  Button: {
    schema: ButtonPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <Button {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: ButtonSidebarPanel,
    menu: {
      label: 'Button',
      icon: <SmartButtonOutlined />,
      defaultData: () => ({
        props: { text: 'Button', url: 'https://www.usewaypoint.com' },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
    cloneBehavior: 'simple' as const,
  },

  Image: {
    schema: ImagePropsSchema,
    editorComponent: (data) => {
      const props = {
        ...data,
        props: {
          ...data.props,
          url: data.props?.url ?? 'https://placehold.co/600x400@2x/F8F8F8/CCC?text=Your%20image',
        },
      };
      return (
        <EditorBlockWrapper>
          <Image {...props} />
        </EditorBlockWrapper>
      );
    },
    inspectorPanel: ImageSidebarPanel,
    menu: {
      label: 'Image',
      icon: <ImageOutlined />,
      defaultData: () => ({
        props: {
          url: 'https://assets.usewaypoint.com/sample-image.jpg',
          alt: 'Sample product',
          contentAlignment: 'middle' as const,
          linkHref: null,
        },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
    cloneBehavior: 'simple' as const,
  },

  Avatar: {
    schema: AvatarPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <Avatar {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: AvatarSidebarPanel,
    menu: {
      label: 'Avatar',
      icon: <AccountCircleOutlined />,
      defaultData: () => ({
        props: { imageUrl: 'https://ui-avatars.com/api/?size=128', shape: 'circle' as const },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
    cloneBehavior: 'simple' as const,
  },

  Divider: {
    schema: DividerPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <Divider {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: DividerSidebarPanel,
    menu: {
      label: 'Divider',
      icon: <HorizontalRuleOutlined />,
      defaultData: () => ({
        style: { padding: { top: 16, right: 0, bottom: 16, left: 0 } },
        props: { lineColor: '#CCCCCC' },
      }),
    },
    cloneBehavior: 'simple' as const,
  },

  Spacer: {
    schema: SpacerPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <Spacer {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: SpacerSidebarPanel,
    menu: {
      label: 'Spacer',
      icon: <Crop32Outlined />,
      defaultData: () => ({}),
    },
    cloneBehavior: 'simple' as const,
  },

  Html: {
    schema: HtmlPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <Html {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: HtmlSidebarPanel,
    menu: {
      label: 'Html',
      icon: <HtmlOutlined />,
      defaultData: () => ({
        props: { contents: '<strong>Hello world</strong>' },
        style: {
          fontSize: 16,
          textAlign: null,
          padding: { top: 16, bottom: 16, left: 24, right: 24 },
        },
      }),
    },
    cloneBehavior: 'simple' as const,
  },

  // ── Container blocks ──

  ColumnsContainer: {
    schema: ColumnsContainerPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <ColumnsContainerEditor {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: ColumnsContainerSidebarPanel,
    menu: {
      label: 'Columns',
      icon: <ViewColumnOutlined />,
      defaultData: () => ({
        props: {
          columnsGap: 16,
          columnsCount: 3 as const,
          columns: [{ childrenIds: [] }, { childrenIds: [] }, { childrenIds: [] }] as [
            { childrenIds: string[] },
            { childrenIds: string[] },
            { childrenIds: string[] },
          ],
        },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
    cloneBehavior: 'container' as const,
  },

  Container: {
    schema: ContainerPropsSchema,
    editorComponent: (props) => (
      <EditorBlockWrapper>
        <ContainerEditor {...props} />
      </EditorBlockWrapper>
    ),
    inspectorPanel: ContainerSidebarPanel,
    menu: {
      label: 'Container',
      icon: <LibraryAddOutlined />,
      defaultData: () => ({
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      }),
    },
    cloneBehavior: 'container' as const,
  },

  // ── Root block ──

  EmailLayout: {
    schema: EmailLayoutPropsSchema,
    editorComponent: (p) => <EmailLayoutEditor {...p} />,
    inspectorPanel: EmailLayoutSidebarPanel,
    // No menu entry — EmailLayout is never added via the add-block menu
    cloneBehavior: 'forbidden' as const,
  },
});

// ---------------------------------------------------------------------------
// Derived types — re-exported for convenience.
// These can also be imported from documents/editor/core.tsx (which derives
// from this same registry).
// ---------------------------------------------------------------------------

const editorDictionary = blockRegistry.getEditorDictionary();
export const EditorBlockSchema = buildBlockConfigurationSchema(editorDictionary);
export type TEditorBlock = z.infer<typeof EditorBlockSchema>;
export type TEditorConfiguration = Record<string, TEditorBlock>;
export const EditorConfigurationSchema = z.record(z.string(), EditorBlockSchema);
