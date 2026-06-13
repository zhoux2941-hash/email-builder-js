import React, { useCallback, useEffect, useState } from 'react';

import { getNextIndex } from './keyboardNavigation';

interface UseBlockPaletteKeyboardOptions<T> {
  items: readonly T[];
  onSelect: (item: T) => void;
  onClose: () => void;
}

interface UseBlockPaletteKeyboardReturn {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
}

export default function useBlockPaletteKeyboard<T>({
  items,
  onSelect,
  onClose,
}: UseBlockPaletteKeyboardOptions<T>): UseBlockPaletteKeyboardReturn {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(items.length > 0 ? 0 : -1);
  }, [items.length]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setActiveIndex((prev) => getNextIndex(prev, 1, items.length));
          break;
        case 'ArrowUp':
          event.preventDefault();
          setActiveIndex((prev) => getNextIndex(prev, -1, items.length));
          break;
        case 'Enter':
          event.preventDefault();
          if (activeIndex >= 0 && activeIndex < items.length) {
            onSelect(items[activeIndex]);
          }
          break;
        case 'Escape':
          event.stopPropagation();
          onClose();
          break;
      }
    },
    [activeIndex, items, onSelect, onClose],
  );

  return { activeIndex, setActiveIndex, onKeyDown };
}
