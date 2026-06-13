import React from 'react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

jest.mock('../blockRegistry', () => ({
  BLOCK_REGISTRY: [
    {
      id: 'Heading',
      label: 'Heading',
      keywords: ['title'],
      icon: null,
      createDefaultBlock: () => ({ type: 'Heading', data: {} }),
    },
    {
      id: 'Text',
      label: 'Text',
      keywords: ['paragraph'],
      icon: null,
      createDefaultBlock: () => ({ type: 'Text', data: {} }),
    },
    {
      id: 'Button',
      label: 'Button',
      keywords: ['cta'],
      icon: null,
      createDefaultBlock: () => ({ type: 'Button', data: {} }),
    },
  ],
}));

// eslint-disable-next-line @typescript-eslint/no-var-requires
const BlockPalette = require('../BlockPalette').default;

describe('BlockPalette', () => {
  let anchorEl: HTMLDivElement;
  let setAnchorEl: jest.Mock;
  let onSelect: jest.Mock;

  beforeEach(() => {
    anchorEl = document.createElement('div');
    document.body.appendChild(anchorEl);
    setAnchorEl = jest.fn();
    onSelect = jest.fn();
  });

  afterEach(() => {
    document.body.removeChild(anchorEl);
  });

  function renderPalette() {
    return render(
      <BlockPalette anchorEl={anchorEl} setAnchorEl={setAnchorEl} onSelect={onSelect} />,
    );
  }

  it('renders all blocks when search is empty', () => {
    renderPalette();
    expect(screen.getByText('Heading')).toBeTruthy();
    expect(screen.getByText('Text')).toBeTruthy();
    expect(screen.getByText('Button')).toBeTruthy();
  });

  it('filters blocks by name', () => {
    renderPalette();
    const input = screen.getByPlaceholderText('Search blocks...');
    fireEvent.change(input, { target: { value: 'hea' } });
    expect(screen.getByText('Heading')).toBeTruthy();
    expect(screen.queryByText('Text')).toBeNull();
    expect(screen.queryByText('Button')).toBeNull();
  });

  it('inserts block via keyboard: arrow down + enter', () => {
    renderPalette();
    const input = screen.getByPlaceholderText('Search blocks...');

    // Filter to only "Text"
    fireEvent.change(input, { target: { value: 'text' } });
    expect(screen.getByText('Text')).toBeTruthy();
    expect(screen.queryByText('Heading')).toBeNull();

    // ArrowDown to highlight first (already at 0, but explicit)
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    // Enter to select
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSelect).toHaveBeenCalledWith({ type: 'Text', data: {} });
  });

  it('closes on Escape', () => {
    renderPalette();
    const input = screen.getByPlaceholderText('Search blocks...');
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(setAnchorEl).toHaveBeenCalledWith(null);
  });

  it('shows empty state when no blocks match', () => {
    renderPalette();
    const input = screen.getByPlaceholderText('Search blocks...');
    fireEvent.change(input, { target: { value: 'zzzzz' } });
    expect(screen.getByText('No blocks found')).toBeTruthy();
  });

  it('returns null when anchorEl is null', () => {
    const { container } = render(
      <BlockPalette anchorEl={null} setAnchorEl={setAnchorEl} onSelect={onSelect} />,
    );
    expect(container.innerHTML).toBe('');
  });
});
