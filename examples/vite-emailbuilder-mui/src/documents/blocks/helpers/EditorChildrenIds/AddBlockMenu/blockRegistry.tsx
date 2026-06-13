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

import { TEditorBlock } from '../../../../editor/core';

export interface BlockRegistryEntry {
  id: string;
  label: string;
  keywords: string[];
  icon: JSX.Element;
  createDefaultBlock: () => TEditorBlock;
}

export const BLOCK_REGISTRY: readonly BlockRegistryEntry[] = [
  {
    id: 'Heading',
    label: 'Heading',
    keywords: ['title', 'h1', 'h2', 'h3'],
    icon: <HMobiledataOutlined />,
    createDefaultBlock: () => ({
      type: 'Heading',
      data: {
        props: { text: 'Hello friend' },
        style: {
          padding: { top: 16, bottom: 16, left: 24, right: 24 },
        },
      },
    }),
  },
  {
    id: 'Text',
    label: 'Text',
    keywords: ['paragraph', 'body', 'copy'],
    icon: <NotesOutlined />,
    createDefaultBlock: () => ({
      type: 'Text',
      data: {
        props: { text: 'My new text block' },
        style: {
          padding: { top: 16, bottom: 16, left: 24, right: 24 },
          fontWeight: 'normal',
        },
      },
    }),
  },
  {
    id: 'Button',
    label: 'Button',
    keywords: ['cta', 'link', 'click'],
    icon: <SmartButtonOutlined />,
    createDefaultBlock: () => ({
      type: 'Button',
      data: {
        props: {
          text: 'Button',
          url: 'https://www.usewaypoint.com',
        },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      },
    }),
  },
  {
    id: 'Image',
    label: 'Image',
    keywords: ['photo', 'picture', 'img'],
    icon: <ImageOutlined />,
    createDefaultBlock: () => ({
      type: 'Image',
      data: {
        props: {
          url: 'https://assets.usewaypoint.com/sample-image.jpg',
          alt: 'Sample product',
          contentAlignment: 'middle',
          linkHref: null,
        },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      },
    }),
  },
  {
    id: 'Avatar',
    label: 'Avatar',
    keywords: ['profile', 'user', 'circle'],
    icon: <AccountCircleOutlined />,
    createDefaultBlock: () => ({
      type: 'Avatar',
      data: {
        props: {
          imageUrl: 'https://ui-avatars.com/api/?size=128',
          shape: 'circle',
        },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      },
    }),
  },
  {
    id: 'Divider',
    label: 'Divider',
    keywords: ['hr', 'line', 'separator', 'rule'],
    icon: <HorizontalRuleOutlined />,
    createDefaultBlock: () => ({
      type: 'Divider',
      data: {
        style: { padding: { top: 16, right: 0, bottom: 16, left: 0 } },
        props: {
          lineColor: '#CCCCCC',
        },
      },
    }),
  },
  {
    id: 'Spacer',
    label: 'Spacer',
    keywords: ['gap', 'space', 'padding'],
    icon: <Crop32Outlined />,
    createDefaultBlock: () => ({
      type: 'Spacer',
      data: {},
    }),
  },
  {
    id: 'Html',
    label: 'Html',
    keywords: ['code', 'custom', 'raw'],
    icon: <HtmlOutlined />,
    createDefaultBlock: () => ({
      type: 'Html',
      data: {
        props: { contents: '<strong>Hello world</strong>' },
        style: {
          fontSize: 16,
          textAlign: null,
          padding: { top: 16, bottom: 16, left: 24, right: 24 },
        },
      },
    }),
  },
  {
    id: 'ColumnsContainer',
    label: 'Columns',
    keywords: ['grid', 'multi-column', 'layout'],
    icon: <ViewColumnOutlined />,
    createDefaultBlock: () => ({
      type: 'ColumnsContainer',
      data: {
        props: {
          columnsGap: 16,
          columnsCount: 3,
          columns: [{ childrenIds: [] }, { childrenIds: [] }, { childrenIds: [] }],
        },
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      },
    }),
  },
  {
    id: 'Container',
    label: 'Container',
    keywords: ['box', 'section', 'wrapper'],
    icon: <LibraryAddOutlined />,
    createDefaultBlock: () => ({
      type: 'Container',
      data: {
        style: { padding: { top: 16, bottom: 16, left: 24, right: 24 } },
      },
    }),
  },
];
