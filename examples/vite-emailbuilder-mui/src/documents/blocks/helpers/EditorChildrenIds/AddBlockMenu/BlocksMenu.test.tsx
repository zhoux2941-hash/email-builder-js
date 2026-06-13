import React from 'react';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { BUTTONS } from './buttons';
import BlocksMenu from './BlocksMenu';

afterEach(cleanup);

function renderMenu() {
  const onSelect = jest.fn();
  const setAnchorEl = jest.fn();
  // Popover needs a real anchor element; document.body works in jsdom.
  render(<BlocksMenu anchorEl={document.body} setAnchorEl={setAnchorEl} onSelect={onSelect} />);
  const input = screen.getByRole('textbox') as HTMLInputElement;
  return { onSelect, setAnchorEl, input };
}

describe('BlocksMenu', () => {
  it('renders a search field and one row per block when opened', () => {
    renderMenu();
    expect(screen.getByRole('textbox')).toBeTruthy();
    expect(screen.getAllByRole('menuitem')).toHaveLength(BUTTONS.length);
    expect(screen.getByText('Heading')).toBeTruthy();
    expect(screen.getByText('Columns')).toBeTruthy();
  });

  it('filters the rows by block name (case-insensitive)', () => {
    const { input } = renderMenu();

    fireEvent.change(input, { target: { value: 'COL' } });

    const rows = screen.getAllByRole('menuitem');
    expect(rows).toHaveLength(1);
    expect(screen.getByText('Columns')).toBeTruthy();
    expect(screen.queryByText('Heading')).toBeNull();
  });

  it('inserts the highlighted (first) block on Enter and closes', () => {
    const { input, onSelect, setAnchorEl } = renderMenu();

    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][0].type).toBe('Heading');
    expect(setAnchorEl).toHaveBeenCalledWith(null);
  });

  it('moves the highlight with ArrowDown before inserting on Enter', () => {
    const { input, onSelect } = renderMenu();

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][0].type).toBe('Text');
  });

  it('inserts the matching block when filtering then pressing Enter', () => {
    const { input, onSelect, setAnchorEl } = renderMenu();

    fireEvent.change(input, { target: { value: 'button' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][0].type).toBe('Button');
    expect(setAnchorEl).toHaveBeenCalledWith(null);
  });

  it('closes on Escape without inserting', () => {
    const { input, onSelect, setAnchorEl } = renderMenu();

    fireEvent.keyDown(input, { key: 'Escape' });

    expect(setAnchorEl).toHaveBeenCalledWith(null);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('shows an empty state and inserts nothing when nothing matches', () => {
    const { input, onSelect } = renderMenu();

    fireEvent.change(input, { target: { value: 'zzz-no-such-block' } });

    expect(screen.queryAllByRole('menuitem')).toHaveLength(0);
    expect(screen.getByText('No blocks found')).toBeTruthy();

    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSelect).not.toHaveBeenCalled();
  });
});
