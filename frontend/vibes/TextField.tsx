/**
 * Reusable TextField component
 */

import React from "react";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export function TextField({
  label,
  error,
  fullWidth = false,
  className = "",
  ...props
}: TextFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${fullWidth ? "w-full" : "w-auto"}`}>
      {label && (
        <label className="text-sm font-semibold text-gray-900">
          {label}
        </label>
      )}

      <input
        {...props}
        className={`
          rounded-md border px-3 py-2 text-base
          bg-white text-gray-900 outline-none transition-colors
          ${error ? "border-red-600" : "border-gray-200"}
          focus:border-blue-500
          ${className}
        `}
      />

      {error && <span className="-mt-1 text-xs text-red-600">{error}</span>}
    </div>
  );
}