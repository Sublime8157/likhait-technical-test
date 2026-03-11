import { tableStyles } from "../styles/TableStyles";
import { Button, Modal, Pagination } from "../vibes";
import { CategoriesForm } from "./CategoriesForm";
import type { Category, CategoryFormData } from "../types";
import type { ReactNode } from "react";

interface CategoryTableProps {
  categories: Category[];
  selectedRowId: number | null;
  currentPage: number;
  isModalOpen: boolean;
  isConfirmOpen: boolean;
  selectedCategory: Category | null;
  formError: string;

  confirmTitle: string;
  confirmMessage: ReactNode;
  confirmLabel: string;
  confirmVariant: "primary" | "secondary" | "danger";

  onSelectRow: (id: number) => void;
  onRowDoubleClick: (category: Category) => void;
  onPageChange: (page: number) => void;
  onCloseModal: () => void;
  onCloseConfirm: () => void;
  onOpenConfirm: () => void;
  onConfirmAction: () => void;
  onSubmitCategory: (data: CategoryFormData) => Promise<boolean | void>;
  onUpdateRequest: (data: CategoryFormData) => Promise<boolean | void>;
}

const ITEMS_PER_PAGE = 10;

const CategoryTable = ({
  categories,
  selectedRowId,
  currentPage,
  isModalOpen,
  isConfirmOpen,
  selectedCategory,
  formError,
  confirmTitle,
  confirmMessage,
  confirmLabel,
  confirmVariant,
  onSelectRow,
  onRowDoubleClick,
  onPageChange,
  onCloseModal,
  onCloseConfirm,
  onOpenConfirm,
  onConfirmAction,
  onSubmitCategory,
  onUpdateRequest,
}: CategoryTableProps) => {
  const totalPages = Math.ceil(categories.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentCategory = categories.slice(startIndex, endIndex);

  return (
    <>
      <table style={{ ...tableStyles.table, marginTop: "32px" }}>
        <thead style={tableStyles.thead}>
          <tr>
            <th style={tableStyles.th}>Name</th>
            <th style={tableStyles.th}>Active</th>
          </tr>
        </thead>

        <tbody>
          {currentCategory.map((category) => (
            <tr
              key={category.id}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelectRow(category.id)}
              onDoubleClick={() => onRowDoubleClick(category)}
              style={{
                cursor: "pointer",
                backgroundColor:
                  selectedRowId === category.id ? "#e8f2ff" : "transparent",
                userSelect: "none",
              }}
              title="Double click to edit"
            >
              <td style={tableStyles.td}>{category.name}</td>
              <td style={tableStyles.td}>{category.active ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        title={selectedCategory ? "Edit Category" : "Add New Category"}
        error={formError}
      >
        <CategoriesForm
          initialData={
            selectedCategory
              ? {
                  name: selectedCategory.name,
                  active: selectedCategory.active ?? true,
                }
              : undefined
          }
          onSubmit={(data) => {
            if (selectedCategory) {
              return onUpdateRequest(data);
            }

            return onSubmitCategory(data);
          }}
          onCancel={onCloseModal}
          onDelete={selectedCategory ? onOpenConfirm : undefined}
          submitLabel={selectedCategory ? "Update Category" : "Add Category"}
        />
      </Modal>

      <Modal
        isOpen={isConfirmOpen}
        onClose={onCloseConfirm}
        title={confirmTitle}
        error=""
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <p style={{ margin: 0 }}>{confirmMessage}</p>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "0.5rem",
            }}
          >
            <Button variant="secondary" onClick={onCloseConfirm}>
              Cancel
            </Button>
            <Button variant={confirmVariant} onClick={onConfirmAction}>
              {confirmLabel}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default CategoryTable;
