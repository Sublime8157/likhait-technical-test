/**
 * Reusable SelectBox component
 */

import React from "react";

interface SelectBoxProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  options: Array<{ value: string; label: string }>;
}

export function SelectBox({
  label,
  error,
  fullWidth = false,
  options,
  className = "",
  ...props
}: SelectBoxProps) {
  return (
    <div className={`flex flex-col gap-2 ${fullWidth ? "w-full" : "w-auto"}`}>
      {label && (
        <label className="text-sm font-semibold text-gray-900">
          {label}
        </label>
      )}

      <select
        {...props}
        className={`
          rounded-md border px-3 py-2 text-base
          bg-white text-gray-900 outline-none transition-colors
          ${error ? "border-red-600" : "border-gray-200"}
          focus:border-blue-500
          cursor-pointer
          ${className}
        `}
      >
        <option value="">Select...</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <span className="-mt-1 text-xs text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}