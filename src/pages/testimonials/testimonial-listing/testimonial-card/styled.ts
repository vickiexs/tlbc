import styled from "styled-components";

export const TestimonialCard = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(5),
  borderRadius: "10px",
  overflow: "hidden",
  backgroundColor: theme.palette.white,
  padding: theme.spacing(10),
  boxShadow: "5px 5px 14px 8px #dedede",

  [`@media ${theme.breakpoints.md}`]: {
    boxShadow: "3px 3px 12px 3px #dedede",
  },
  [`@media ${theme.breakpoints.sm}`]: {
    padding: theme.spacing(7),
  },
}));

export const CardHeader = styled("div")(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(5),
  alignItems: "center",

  ".avatar": {
    minWidth: 60,
  },
}));

export const GuestDetails = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
}));

export const Heading = styled("div")(({ theme }) => ({
  fontSize: theme.fontSize(4),
  fontWeight: theme.fontWeight.semiBold,
  textTransform: "uppercase",

  "&.location": {
    fontWeight: theme.fontWeight.regular,
  },
  "&.trip": {
    textAlign: "left",
    fontWeight: theme.fontWeight.regular,
    fontStyle: "italic",
    letterSpacing: "0.3px",
    marginTop: "30px",
    lineHeight: "30px",
    [`@media ${theme.breakpoints.md}`]: {
      lineHeight: "26px",
    },
  },

  [`@media ${theme.breakpoints.md}`]: {
    fontSize: "14px",
  },
}));

export const EXPAND_DURATION = "0.45s";
const EXPAND_TRANSITION = `${EXPAND_DURATION} ease-in-out`;

// Collapsed max-height lives here; when expanded the card sets an inline
// max-height in px (the measured text height) so the change can be animated.
export const Testimonial = styled("div")(({ theme }) => ({
  position: "relative",
  textAlign: "justify",
  overflow: "hidden",
  height: "auto",
  maxHeight: "calc(8 * 30px)",
  transition: `max-height ${EXPAND_TRANSITION}`,

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
  },

  p: {
    marginBottom: "30px",
    lineHeight: "30px",
    [`@media ${theme.breakpoints.md}`]: {
      lineHeight: "26px",
    },
  },

  em: {
    paddingRight: "1.5px",
  },

  [`@media ${theme.breakpoints.md}`]: {
    maxHeight: "calc(7 * 27px)",
  },
  [`@media ${theme.breakpoints.xs}`]: {
    maxHeight: "calc(7 * 25.65px)",
  },
}));

export const Button = styled("button")(({ theme }) => ({
  WebkitTapHighlightColor: "transparent",
  position: "relative",
  backgroundColor: "transparent",
  border: "none",
  padding: 0,
  display: "flex",
  gap: theme.spacing(2),
  alignItems: "center",
  alignSelf: "flex-start",
  color: "inherit",
  fontFamily: "Titillium Web",
  fontSize: theme.fontSize(4),
  fontWeight: theme.fontWeight.semiBold,
  textTransform: "uppercase",
  textDecoration: "none",
  transition: "all 0.15s ease-in-out",
  svg: {
    transform: "rotate(0deg)",
    transition: "all 0.3s ease-in-out",
    height: "12px",
    fill: "inherit",
  },
  "&:before": {
    transition: "all 500ms ease-in-out",
    height: "2px",
    content: '""',
    position: "absolute",
    backgroundColor: theme.palette.text,
    width: "0%",
    bottom: "-3px",

    [`@media ${theme.breakpoints.md}`]: {
      width: "0%",
    },
  },
  "&:hover:before": {
    width: "100%",

    [`@media ${theme.breakpoints.md}`]: {
      width: "0%",
    },
  },
  "&:hover": {
    transition: "all 0.15s ease-in-out",
  },

  "&.read-less": {
    svg: {
      transform: "rotate(180deg)",
      transition: "all 0.3s ease-in-out",
    },
  },

  [`@media ${theme.breakpoints.md}`]: {
    fontSize: "14px",
  },
}));
