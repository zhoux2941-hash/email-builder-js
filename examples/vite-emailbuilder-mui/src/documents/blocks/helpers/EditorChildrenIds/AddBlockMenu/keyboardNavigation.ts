export function getNextIndex(currentIndex: number, direction: 1 | -1, itemCount: number): number {
  if (itemCount === 0) return -1;
  if (currentIndex === -1) return direction === 1 ? 0 : itemCount - 1;
  return (currentIndex + direction + itemCount) % itemCount;
}
