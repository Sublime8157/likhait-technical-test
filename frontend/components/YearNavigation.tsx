import React from "react";

interface YearNavigationProps {
  currentYear: number;
  onYearChange: (year: number) => void;
}

export function YearNavigation({
  currentYear,
  onYearChange,
}: YearNavigationProps) {
  return (
    <div className="mr-[120px] flex items-center gap-4">
      <button
        type="button"
        onClick={() => onYearChange(currentYear - 1)}
        className="cursor-pointer flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-white text-lg text-gray-700 transition-all duration-200  hover:bg-gray-100"
      >
        ←
      </button>

      <div className="min-w-[120px] text-center text-4xl font-bold text-gray-900">
        {currentYear}
      </div>

      <button
        type="button"
        onClick={() => onYearChange(currentYear + 1)}
        className="cursor-pointer flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-white text-lg text-gray-700 transition-all duration-200  hover:bg-gray-100"
      >
        →
      </button>
    </div>
  );
}

export default YearNavigation;