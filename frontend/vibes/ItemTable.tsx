/**
 * Reusable ItemTable component
 */

import React from "react";

interface Column {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  width?: string;
  render?: (item: any) => React.ReactNode;
}

interface ItemTableProps {
  columns: Column[];
  data: any[];
  emptyMessage?: string;
}

export function ItemTable({
  columns,
  data,
  emptyMessage = "No data available",
}: ItemTableProps) {
  const getAlignClass = (align: "left" | "center" | "right" = "left") => {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      default:
        return "text-left";
    }
  };

  if (data.length === 0) {
    return (
      <div className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white">
        <div className="p-8 text-center text-gray-500">{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white">
      <table className="w-full border-collapse">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`border-b-2 border-gray-200 px-3 py-3 font-semibold text-gray-900 ${getAlignClass(
                  column.align
                )}`}
                style={column.width ? { width: column.width } : undefined}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`border-b border-gray-200 px-3 py-3 text-gray-900 ${getAlignClass(
                    column.align
                  )}`}
                >
                  {column.render
                    ? column.render(item)
                    : (item[column.key] ?? "-")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}