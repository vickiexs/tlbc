import {
  RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useWindowSize } from "@uidotdev/usehooks";

import { EllipsisPosition, findEllipsisPosition } from "../findEllipsisPosition";

/**
 * Tracks whether the text inside a height-clamped container (max-height +
 * overflow: hidden) is cut off and, if so, where a "..." should be placed so
 * that it ends the last visible line. Render the result with the
 * InlineEllipsis component, inside the same (position: relative) container.
 *
 * Pass `enabled: false` while the container is not clamped (e.g. expanded) to
 * keep the last measurement instead of re-measuring.
 */
export function useInlineEllipsis(
  containerRef: RefObject<HTMLElement>,
  enabled = true
) {
  const { width } = useWindowSize();

  const ellipsisRef = useRef<HTMLSpanElement>(null);
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const [isClamped, setIsClamped] = useState(false);
  const [position, setPosition] = useState<EllipsisPosition | null>(null);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container || !enabledRef.current) return;

    const clamped = container.scrollHeight > container.clientHeight + 1;
    setIsClamped(clamped);

    const nextPosition = clamped
      ? findEllipsisPosition(container, ellipsisRef.current?.offsetWidth ?? 0)
      : null;
    setPosition((prevState) =>
      prevState?.top === nextPosition?.top &&
      prevState?.left === nextPosition?.left &&
      prevState?.height === nextPosition?.height
        ? prevState
        : nextPosition
    );
  }, [containerRef]);

  // Re-measure whenever the window width changes and the text reflows, and
  // once the ellipsis itself has been rendered (isClamped) so its width is known
  useLayoutEffect(measure, [measure, width, isClamped]);

  // ...and when the text changes size without the window doing so
  // (e.g. once web fonts have loaded)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isMounted = true;
    document.fonts?.ready.then(() => isMounted && measure());

    if (typeof ResizeObserver === "undefined") {
      return () => {
        isMounted = false;
      };
    }

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    if (container.firstElementChild) {
      observer.observe(container.firstElementChild);
    }
    return () => {
      isMounted = false;
      observer.disconnect();
    };
  }, [containerRef, measure]);

  return { isClamped, position, ellipsisRef, measure };
}
