/**
 * Reusable FormControl component for consistent form field styling
 */

import React from "react";

interface FormControlProps {
  label?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  fullWidth?: boolean;
}

export function FormControl({
  label,
  error,
  required,
  children,
  fullWidth = false,
}: FormControlProps) {
  return (
    <div className={`flex flex-col gap-2 ${fullWidth ? "w-full" : "w-auto"}`}>
      {label && (
        <label className="flex items-center gap-1 text-sm font-semibold text-gray-900">
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
      )}

      {children}

      {error && (
        <span className="-mt-1 text-xs text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}