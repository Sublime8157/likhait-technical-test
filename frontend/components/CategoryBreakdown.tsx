import React from "react";
import { CATEGORY_EMOJIS } from "../constants/categoryEmojis";

interface CategoryData {
  category: string;
  amount: number;
  count: number;
}

interface CategoryBreakdownProps {
  categories: CategoryData[];
  total: number;
  totalCount: number;
}

const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({
  categories,
  total,
  totalCount,
}) => {
  const [isCollapsed, setIsCollapsed] = React.useState(true);

  const formatAmount = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const toggleCollapsed = () => {
    setIsCollapsed((prev) => !prev);
  };

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
      <div
        className="flex cursor-pointer items-center gap-3 border-b border-gray-200 bg-gray-50 px-6 py-4"
        onClick={toggleCollapsed}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleCollapsed();
          }
        }}
      >
        <span className="text-sm font-semibold tracking-[0.05em] text-gray-700">
          TOTAL:
        </span>

        <span className="text-3xl font-bold text-gray-900">
          {formatAmount(total)}
        </span>

        <span className="ml-auto text-sm text-gray-500">
          ({totalCount} transactions)
        </span>

        <button
          type="button"
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-700 transition-all duration-200 hover:bg-gray-200 hover:text-gray-900"
          aria-label={isCollapsed ? "Expand" : "Collapse"}
          onClick={(e) => {
            e.stopPropagation();
            toggleCollapsed();
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            className={`transition-transform duration-200 ${
              isCollapsed ? "rotate-180" : "rotate-0"
            }`}
          >
            <path d="M8 11l-5-5h10z" />
          </svg>
        </button>
      </div>

      {!isCollapsed && (
        <div className="p-2">
          {categories.map((category) => (
            <div
              key={category.category}
              className="mb-2 flex items-center justify-between rounded-lg bg-gray-50 px-6 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] last:mb-0"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-white text-[32px] shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
                  {CATEGORY_EMOJIS[category.category] || "📊"}
                </span>

                <div className="flex flex-col gap-1">
                  <div className="text-lg font-semibold text-gray-900">
                    {category.category}
                  </div>
                  <div className="text-sm text-gray-500">
                    {category.count} transaction
                    {category.count !== 1 ? "s" : ""}
                  </div>
                </div>
              </div>

              <div className="text-2xl font-bold text-gray-900">
                {formatAmount(category.amount)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryBreakdown;