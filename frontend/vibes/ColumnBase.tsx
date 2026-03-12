/**
 * Base column component for tables
 */

import React from "react";

interface ColumnBaseProps {
  children: React.ReactNode;
  align?: "left" | "center" | "right";
  width?: string;
  isHeader?: boolean;
}

export function ColumnBase({
  children,
  align = "left",
  width,
  isHeader = false,
}: ColumnBaseProps) {
  const Tag = isHeader ? "th" : "td";

  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const headerClasses = isHeader
    ? "font-semibold bg-gray-50"
    : "font-normal";

  return (
    <Tag
      className={`px-3 py-3 border-b border-gray-200 text-gray-900 ${alignClasses[align]} ${headerClasses}`}
      style={width ? { width } : undefined}
    >
      {children}
    </Tag>
  );
}