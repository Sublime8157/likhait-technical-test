import { COLORS } from "../constants/colors";
import React from "react";

export const pageStyles = {
  page: {
    padding: "48px 64px",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  } as React.CSSProperties,

  header: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    justifyContent: "space-between",
  } as React.CSSProperties,

  leftHeader: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  } as React.CSSProperties,

  title: {
    fontSize: "40px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
    margin: 0,
    flexShrink: 0,
  } as React.CSSProperties,

  loading: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "48px",
    fontSize: "18px",
    color: COLORS.secondary.s08,
  } as React.CSSProperties,

  tableWrapper: {
    marginTop: "32px",
  } as React.CSSProperties,
};