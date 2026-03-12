/**
 * Month navigation component
 */

import React from "react";

interface MonthNavigationProps {
  currentMonth: number;
  currentYear: number;
  onMonthChange: (month: number, year: number) => void;
}

const MONTHS = [
  { label: "Jan", value: 1 },
  { label: "Feb", value: 2 },
  { label: "Mar", value: 3 },
  { label: "Apr", value: 4 },
  { label: "May", value: 5 },
  { label: "Jun", value: 6 },
  { label: "Jul", value: 7 },
  { label: "Aug", value: 8 },
  { label: "Sep", value: 9 },
  { label: "Oct", value: 10 },
  { label: "Nov", value: 11 },
  { label: "Dec", value: 12 },
];

export function MonthNavigation({
  currentMonth,
  currentYear,
  onMonthChange,
}: MonthNavigationProps) {
  const today = new Date();
  const realCurrentMonth = today.getMonth() + 1;
  const realCurrentYear = today.getFullYear();

  const isFutureMonth = (month: number, year: number) => {
    return (
      year > realCurrentYear ||
      (year === realCurrentYear && month > realCurrentMonth)
    );
  };

  const isNextMonthDisabled =
    currentYear > realCurrentYear ||
    (currentYear === realCurrentYear && currentMonth >= realCurrentMonth);

  const handlePreviousMonth = () => {
    if (currentMonth === 1) {
      onMonthChange(12, currentYear - 1);
    } else {
      onMonthChange(currentMonth - 1, currentYear);
    }
  };

  const handleNextMonth = () => {
    if (isNextMonthDisabled) return;

    if (currentMonth === 12) {
      onMonthChange(1, currentYear + 1);
    } else {
      onMonthChange(currentMonth + 1, currentYear);
    }
  };

  return (
    <div className="flex items-center gap-4 py-4">
      <button
        type="button"
        className="cursor-pointer flex min-w-12 items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-base font-medium text-white shadow-sm transition-colors duration-200 hover:bg-blue-500"
        onClick={handlePreviousMonth}
        title="Previous month"
      >
        ←
      </button>

      <div className="grid flex-1 grid-cols-12 gap-3">
        {MONTHS.map((month) => {
          const isDisabled = isFutureMonth(month.value, currentYear);
          const isActive = currentMonth === month.value;

          return (
            <button
              key={month.value}
              type="button"
              className={[
                "cursor-pointer rounded-lg px-5 py-3 text-base font-medium shadow-sm transition-all duration-200",
                isDisabled
                  ? "cursor-not-allowed bg-white text-gray-400 opacity-60"
                  : isActive
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100",
              ].join(" ")}
              onClick={() => {
                if (!isDisabled) {
                  onMonthChange(month.value, currentYear);
                }
              }}
              disabled={isDisabled}
            >
              {month.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={[
          "cursor-pointer flex min-w-12 items-center justify-center rounded-lg px-4 py-3 text-base font-medium shadow-sm transition-colors duration-200",
          isNextMonthDisabled
            ? "cursor-not-allowed bg-gray-100 text-gray-400 opacity-70"
            : "bg-blue-600 text-white hover:bg-blue-500",
        ].join(" ")}
        onClick={handleNextMonth}
        disabled={isNextMonthDisabled}
        title="Next month"
      >
        →
      </button>
    </div>
  );
}