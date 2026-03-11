/**
 * Reusable Checkbox component
 */

import React from "react";
import { COLORS } from "../constants/colors";

interface CheckBoxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function CheckBox({ label, error, ...props }: CheckBoxProps) {
  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  };

  const checkboxRowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "0.875rem",
    fontWeight: 600,
    color: COLORS.text.primary,
  };

  const checkboxStyle: React.CSSProperties = {
    width: "16px",
    height: "16px",
    cursor: "pointer",
  };

  const errorStyle: React.CSSProperties = {
    fontSize: "0.75rem",
    color: COLORS.danger,
  };

  return (
    <div style={containerStyle}>
      <label style={checkboxRowStyle}>
        <input type="checkbox" style={checkboxStyle} {...props} />
        {label && <span style={labelStyle}>{label}</span>}
      </label>

      {error && <span style={errorStyle}>{error}</span>}
    </div>
  );
}