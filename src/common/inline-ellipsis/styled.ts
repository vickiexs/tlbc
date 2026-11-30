import styled from "styled-components";

// The "..." that ends the last visible line of clamped text. It is positioned
// (top/left/height) over the end of that line; the background hides whatever
// is left of the line after it.
export const InlineEllipsis = styled("span").withConfig({
  shouldForwardProp: (props) => !["isVisible", "fadeInDelay"].includes(props),
})<{ isVisible: boolean; fadeInDelay: string }>(
  ({ theme, isVisible, fadeInDelay }) => ({
    position: "absolute",
    right: 0,
    backgroundColor: theme.palette.white,
    textAlign: "left",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    userSelect: "none",
    opacity: isVisible ? 1 : 0,
    // Fades in (optionally after a delay), disappears straight away
    transition: isVisible
      ? `opacity 0.2s ease-in-out ${fadeInDelay}`
      : "opacity 0.1s ease-in-out",

    span: {
      display: "inline-block",
      letterSpacing: "1px",
    },

    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
    },
  })
);
