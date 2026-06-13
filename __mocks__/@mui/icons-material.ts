import React from 'react';

const createIconStub = (name: string) => {
  const Icon = React.forwardRef<SVGSVGElement, Record<string, unknown>>((props, ref) =>
    React.createElement('span', { 'data-testid': `icon-${name}`, ref, ...props }, name),
  );
  Icon.displayName = name;
  return Icon;
};

export const HMobiledataOutlined = createIconStub('HMobiledataOutlined');
export const NotesOutlined = createIconStub('NotesOutlined');
export const SmartButtonOutlined = createIconStub('SmartButtonOutlined');
export const ImageOutlined = createIconStub('ImageOutlined');
export const AccountCircleOutlined = createIconStub('AccountCircleOutlined');
export const HorizontalRuleOutlined = createIconStub('HorizontalRuleOutlined');
export const Crop32Outlined = createIconStub('Crop32Outlined');
export const HtmlOutlined = createIconStub('HtmlOutlined');
export const ViewColumnOutlined = createIconStub('ViewColumnOutlined');
export const LibraryAddOutlined = createIconStub('LibraryAddOutlined');
export const AddOutlined = createIconStub('AddOutlined');
