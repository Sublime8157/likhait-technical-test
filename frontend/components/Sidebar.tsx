import React from "react";

interface SidebarProps {
  onNavigate?: (page: string) => void;
  currentPage?: string;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  onNavigate,
  currentPage = "history",
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const isHistoryActive = currentPage === "history";

  return (
    <aside
      className={`fixed left-0 top-0 flex h-screen flex-col border-r border-gray-200 bg-gradient-to-b from-blue-50 to-blue-100 transition-[width] duration-100 ease-in-out ${
        isCollapsed ? "w-[80px]" : "w-[360px]"
      }`}
    >
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-6">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-[28px] font-bold text-white">
            $
          </span>

          {!isCollapsed && (
            <div className="flex flex-col">
              <div className="text-2xl font-bold leading-tight text-blue-900">
                Expense Tracker
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="cursor-pointer ml-4 flex h-10 w-10 items-center justify-center rounded-lg bg-transparent transition-colors duration-200 hover:bg-blue-200"
          aria-label="Toggle sidebar"
          onClick={onToggleCollapse}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#464343"
            strokeWidth="2"
            className={`transition-transform duration-300 ease-in-out ${
              isCollapsed ? "rotate-180" : "rotate-0"
            }`}
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>

      <nav className="flex-1 py-4">
        <button
          type="button"
          className={`flex w-full items-center gap-4 border-none text-left text-lg font-medium text-blue-900 transition-colors duration-200 ${
            isCollapsed ? "justify-center px-4 py-4" : "justify-start px-6 py-4"
          } ${
            isHistoryActive ? "bg-blue-200" : "bg-transparent hover:bg-blue-100"
          }`}
          onClick={() => onNavigate?.("history")}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>

          {!isCollapsed && <span>History</span>}
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;