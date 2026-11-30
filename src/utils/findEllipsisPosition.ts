export type EllipsisPosition = { top: number; left: number; height: number };

const isSpace = (char: string | undefined) => !char || /\s/.test(char);

/**
 * Works out where a "..." should sit so that it ends the last fully visible
 * line of a height-clamped container. Returned values are px offsets relative
 * to the container. Only relies on Range.getClientRects, which behaves the
 * same in Chrome, Safari, Brave and Firefox.
 */
export function findEllipsisPosition(
  container: HTMLElement,
  ellipsisWidth: number
): EllipsisPosition | null {
  const box = container.getBoundingClientRect();
  const visibleBottom = box.top + container.clientHeight;
  // A line counts as visible when most of it is inside the container (the
  // collapsed height is not always an exact multiple of the line height)
  const isLineVisible = (rect: DOMRect) =>
    rect.top + rect.height * 0.7 <= visibleBottom;
  const range = document.createRange();

  // 1. Find the last text node that has a fully visible line
  let lastNode: Text | null = null;
  let line: DOMRect | null = null;

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (node.parentElement?.closest("[data-ellipsis]")) continue;

    range.selectNodeContents(node);
    for (const rect of Array.from(range.getClientRects())) {
      if (rect.width === 0 || !isLineVisible(rect)) continue;
      if (!line || rect.top >= line.top - 2) {
        lastNode = node;
        line = rect;
      }
    }
  }
  if (!lastNode || !line) return null;

  const node = lastNode;
  const text = node.data;
  const lineMiddle = line.top + line.height / 2;

  // Rect of a single character; collapsed whitespace has none, so step back
  const charRect = (offset: number) => {
    for (let i = offset; i >= 0; i--) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const rect = range.getClientRects()[0];
      if (rect) return rect;
    }
    return null;
  };

  // 2. Binary search for the last character that sits on that line
  let low = 0;
  let high = text.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    const rect = charRect(middle);
    if (rect && rect.top > lineMiddle) {
      high = middle - 1;
    } else {
      low = middle;
    }
  }

  // 3. Step back until there is room for the ellipsis, then to a word boundary
  const maxRight = box.right - ellipsisWidth;
  let end = low;
  let needsWordBoundary = false;
  while (end > 0) {
    const rect = charRect(end);
    if (rect && rect.top <= lineMiddle && rect.right <= maxRight) break;
    needsWordBoundary = true;
    end--;
  }
  if (needsWordBoundary) {
    let boundary = end;
    while (boundary > 0 && !isSpace(text[boundary + 1])) boundary--;
    // Only use the boundary if it is still on the same line
    const rect = charRect(boundary);
    if (boundary > 0 && rect && rect.bottom > line.top) end = boundary;
  }
  // Drop trailing spaces/punctuation so we never render e.g. "family...."
  while (end > 0 && (isSpace(text[end]) || /[.,;:!?…—–-]/.test(text[end]))) {
    end--;
  }

  const endRect = charRect(end);
  if (!endRect) return null;

  return {
    top: Math.round((line.top - box.top) * 100) / 100,
    left: Math.round((endRect.right - box.left) * 100) / 100,
    height: Math.round(line.height * 100) / 100,
  };
}
