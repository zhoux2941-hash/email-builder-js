import { describe, expect, it } from '@jest/globals';

import { filterBlockEntries, SearchableItem } from '../blockSearch';

const ITEMS: SearchableItem[] = [
  { label: 'Heading', keywords: ['title', 'h1', 'h2'] },
  { label: 'Text', keywords: ['paragraph', 'body'] },
  { label: 'Button', keywords: ['cta', 'link'] },
  { label: 'Image', keywords: ['photo', 'picture'] },
  { label: 'Html', keywords: ['code', 'custom'] },
];

describe('filterBlockEntries', () => {
  it('returns all items for empty query', () => {
    const result = filterBlockEntries(ITEMS, '');
    expect(result).toHaveLength(5);
  });

  it('returns all items for whitespace query', () => {
    const result = filterBlockEntries(ITEMS, '   ');
    expect(result).toHaveLength(5);
  });

  it('filters by label case-insensitively', () => {
    const result = filterBlockEntries(ITEMS, 'heading');
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('Heading');
  });

  it('filters by partial label match', () => {
    const result = filterBlockEntries(ITEMS, 'head');
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('Heading');
  });

  it('filters by keyword', () => {
    const result = filterBlockEntries(ITEMS, 'paragraph');
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('Text');
  });

  it('filters by partial keyword match', () => {
    const result = filterBlockEntries(ITEMS, 'cta');
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('Button');
  });

  it('returns multiple matches preserving order', () => {
    // 'h' matches: Heading (label), Text (keyword 'paragraph'), Image (keyword 'photo'), Html (label)
    const result = filterBlockEntries(ITEMS, 'h');
    expect(result.map((r) => r.label)).toEqual(['Heading', 'Text', 'Image', 'Html']);
  });

  it('returns empty array for no match', () => {
    const result = filterBlockEntries(ITEMS, 'xyz');
    expect(result).toHaveLength(0);
  });

  it('preserves original order for multiple matches', () => {
    // 'o' matches: Text (keyword 'body'), Button (label 'button'), Image (keyword 'photo'), Html (keyword 'code')
    const result = filterBlockEntries(ITEMS, 'o');
    expect(result.map((r) => r.label)).toEqual(['Text', 'Button', 'Image', 'Html']);
  });
});
