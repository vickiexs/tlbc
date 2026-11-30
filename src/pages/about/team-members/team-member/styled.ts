import styled from "styled-components";

import { Body } from "../../../../components/typography/styled";

export const StyledContainer = styled(`div`)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(20),
  width: "100%",
  marginBottom: theme.spacing(10),

  [`@media ${theme.breakpoints.xl}`]: {
    gap: theme.spacing(15),
    marginBottom: theme.spacing(5),
  },
  [`@media ${theme.breakpoints.lg}`]: {
    gap: theme.spacing(12),
    marginBottom: 0,
  },
  [`@media ${theme.breakpoints.md}`]: {
    flexDirection: "column",
    gap: theme.spacing(5),
    marginBottom: theme.spacing(2),
  },
}));

export const StyledName = styled("div")(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  alignItems: "center",
  fontSize: theme.fontSize(8),
  fontWeight: theme.fontWeight.semiBold,
  color: "inherit",
  textTransform: "uppercase",
  margin: 0,

  a: {
    marginTop: "2px",
    [`@media ${theme.breakpoints.xs}`]: {
      marginTop: 0,
    },
  },
  "a:hover": {
    svg: {
      fill: theme.palette.primary.main,
    },
  },

  [`@media ${theme.breakpoints.lg}`]: {
    fontSize: theme.fontSize(6),
  },
  [`@media ${theme.breakpoints.md}`]: {
    fontSize: theme.fontSize(5),
  },
}));

export const StyledRole = styled("div")(({ theme }) => ({
  fontSize: theme.fontSize(4),
  fontWeight: theme.fontWeight.semiBold,
  color: "inherit",
  textTransform: "uppercase",
  margin: 0,

  [`@media ${theme.breakpoints.md}`]: {
    fontSize: theme.fontSize(3),
  },
}));

export const StyledImageContainer = styled(`div`)(({ theme }) => ({
  flexBasis: "100%",
  aspectRatio: "16/9",

  [`@media ${theme.breakpoints.md}`]: {
    aspectRatio: "6/4",
  },
}));

export const StyledInfoContainer = styled(`div`)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(5),
  flexBasis: "100%",
  textAlign: "justify",
  overflow: "hidden",

  button: {
    alignSelf: "flex-start",
  },

  [`@media ${theme.breakpoints.lg}`]: {
    gap: theme.spacing(3),
  },
}));

// Matches the font's default ("normal") line height, set explicitly so the
// preview can be clamped to a whole number of lines at every font size
const BIO_LINE_HEIGHT = 1.528;
const bioMaxHeight = (lines: number) => `calc(${lines} * ${BIO_LINE_HEIGHT}em)`;

// Bio preview, clamped to a number of lines; the "..." is placed inside it
export const StyledBio = styled(Body)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  lineHeight: BIO_LINE_HEIGHT,
  maxHeight: bioMaxHeight(9),
  [`@media ${theme.breakpoints.lg}`]: {
    maxHeight: bioMaxHeight(10),
  },
}));

export const StyledModalContent = styled(`div`)(({ theme }) => ({
  position: "relative",
  maxWidth: "1512px",
  maxHeight: "90vh",

  [`@media ${theme.breakpoints.xxl}`]: {
    maxWidth: "80vw",
  },
  [`@media ${theme.breakpoints.lg}`]: {
    gap: theme.spacing(3),
  },
  [`@media ${theme.breakpoints.md}`]: {
    maxWidth: "unset",
    maxHeight: "unset",
    height: "100vh",
    width: "100vw",
  },
}));

export const StyledModalImageContainer = styled(`div`)(({ theme }) => ({
  maxHeight: "650px",
  display: "flex",
  alignItems: "center",
  overflow: "hidden",

  [`@media ${theme.breakpoints.md}`]: {
    maxHeight: "450px",
  },
}));

export const StyledModalTextContainer = styled(`div`)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(5),
  padding: theme.spacing(14),
  textAlign: "justify",

  "p strong": {
    fontWeight: theme.fontWeight.semiBold,
  },
  "p em": {
    fontSize: theme.fontSize(8),
    fontWeight: theme.fontWeight.regular,

    [`@media ${theme.breakpoints.md}`]: {
      fontSize: theme.fontSize(6),
    },
  },

  [`@media ${theme.breakpoints.lg}`]: {
    padding: theme.spacing(10),
  },
  [`@media ${theme.breakpoints.md}`]: {
    gap: theme.spacing(4),
  },
  [`@media ${theme.breakpoints.sm}`]: {
    padding: theme.spacing(7),
  },
}));
