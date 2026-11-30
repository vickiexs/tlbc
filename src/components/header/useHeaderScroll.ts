import { useEffect, useRef, useState } from "react";

// Ignore scroll movements smaller than this (px) so the header does not
// flicker in and out on tiny direction changes
const DIRECTION_THRESHOLD = 4;

type HeaderScrollState = {
  /** False once the user scrolls down; true again when they scroll up */
  visible: boolean;
  /** True while the page is scrolled right to the top */
  atTop: boolean;
  /** True while the page is scrolled less than `transparentUntil` px */
  isOverSpotlight: boolean;
};

/**
 * Scroll state for the header. Unlike reading the raw scroll position, this
 * only causes a re-render when one of the three values actually changes,
 * rather than on every scroll event.
 */
export function useHeaderScroll(transparentUntil: number): HeaderScrollState {
  const [state, setState] = useState<HeaderScrollState>({
    visible: true,
    atTop: true,
    isOverSpotlight: transparentUntil > 0,
  });

  const transparentUntilRef = useRef(transparentUntil);
  transparentUntilRef.current = transparentUntil;

  const updateRef = useRef<() => void>();

  useEffect(() => {
    let lastScrollY = Math.max(0, window.scrollY);
    let frame = 0;

    const update = () => {
      frame = 0;
      // Clamp: iOS reports negative values while rubber-banding at the top
      const scrollY = Math.max(0, window.scrollY);
      const delta = scrollY - lastScrollY;
      const hasMoved = Math.abs(delta) >= DIRECTION_THRESHOLD;
      if (hasMoved) lastScrollY = scrollY;

      const atTop = scrollY === 0;
      const isOverSpotlight = scrollY < transparentUntilRef.current;

      setState((prevState) => {
        const visible = atTop || (hasMoved ? delta < 0 : prevState.visible);

        return prevState.visible === visible &&
          prevState.atTop === atTop &&
          prevState.isOverSpotlight === isOverSpotlight
          ? prevState
          : { visible, atTop, isOverSpotlight };
      });
    };
    updateRef.current = update;

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // The spotlight height changed (new page, resize): re-evaluate straight away
  useEffect(() => {
    updateRef.current?.();
  }, [transparentUntil]);

  return state;
}
