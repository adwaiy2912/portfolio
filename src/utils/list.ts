/**
 * Join an array of strings into an English natural-language list.
 * - 0 items → ""
 * - 1 item  → "a"
 * - 2 items → "a and b"
 * - 3+      → "a, b and c"  (no Oxford comma - matches Wikipedia house style)
 */
export function joinAnd(items: readonly string[]): string {
  const arr = items.filter(Boolean);
  if (arr.length === 0) return "";
  if (arr.length === 1) return arr[0]!;
  if (arr.length === 2) return `${arr[0]} and ${arr[1]}`;
  return `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;
}
