export interface SearchableItem {
  label: string;
  keywords?: string[];
}

export function filterBlockEntries<T extends SearchableItem>(items: readonly T[], query: string): T[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return [...items];
  }
  return items.filter((item) => {
    if (item.label.toLowerCase().includes(trimmed)) {
      return true;
    }
    if (item.keywords) {
      return item.keywords.some((kw) => kw.toLowerCase().includes(trimmed));
    }
    return false;
  });
}
