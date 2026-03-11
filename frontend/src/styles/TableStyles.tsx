import type { CSSProperties } from "react";
import { COLORS } from "../constants/colors";

export const tableStyles: Record<string, CSSProperties> = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: COLORS.background.main,
    borderRadius: "0.5rem",
    overflow: "hidden",
    border: `1px solid ${COLORS.border}`,
  },

  thead: {
    backgroundColor: COLORS.background.card,
  },

  th: {
    padding: "0.75rem",
    textAlign: "left",
    fontWeight: 600,
    color: COLORS.text.primary,
    borderBottom: `2px solid ${COLORS.border}`,
  },

  td: {
    padding: "0.75rem",
    borderBottom: `1px solid ${COLORS.border}`,
    color: COLORS.text.primary,
  },

  empty: {
    padding: "2rem",
    textAlign: "center",
    color: COLORS.text.secondary,
  },

  actions: {
    display: "flex",
    gap: "0.5rem",
  },

};