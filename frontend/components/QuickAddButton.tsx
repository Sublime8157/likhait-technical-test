/**
 * Quick add button component
 */

import React from "react";

interface QuickAddButtonProps {
  onClick: () => void;
}

export function QuickAddButton({ onClick }: QuickAddButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Add expense"
      className="
        fixed bottom-8 right-8 z-[100]
        flex h-[60px] w-[60px] items-center justify-center
        rounded-full bg-blue-600 text-white text-3xl
        shadow-[0_4px_12px_rgba(0,0,0,0.15)]
        transition-transform duration-200
        hover:scale-110
      "
    >
      +
    </button>
  );
}