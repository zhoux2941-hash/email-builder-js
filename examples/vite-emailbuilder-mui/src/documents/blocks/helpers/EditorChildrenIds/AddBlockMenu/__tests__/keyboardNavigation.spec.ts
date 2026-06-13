import { describe, expect, it } from '@jest/globals';

import { getNextIndex } from '../keyboardNavigation';

describe('getNextIndex', () => {
  it('down from nothing goes to first', () => {
    expect(getNextIndex(-1, 1, 5)).toBe(0);
  });

  it('up from nothing goes to last', () => {
    expect(getNextIndex(-1, -1, 5)).toBe(4);
  });

  it('down wraps at end to first', () => {
    expect(getNextIndex(4, 1, 5)).toBe(0);
  });

  it('up wraps at start to last', () => {
    expect(getNextIndex(0, -1, 5)).toBe(4);
  });

  it('normal down', () => {
    expect(getNextIndex(2, 1, 5)).toBe(3);
  });

  it('normal up', () => {
    expect(getNextIndex(2, -1, 5)).toBe(1);
  });

  it('returns -1 for empty list', () => {
    expect(getNextIndex(0, 1, 0)).toBe(-1);
  });

  it('single item always returns 0', () => {
    expect(getNextIndex(0, 1, 1)).toBe(0);
    expect(getNextIndex(0, -1, 1)).toBe(0);
  });
});
