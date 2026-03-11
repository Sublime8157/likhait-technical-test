import { useEffect, useState } from "react";
import { pageStyles } from "../styles/PageStyles";
import { tableStyles } from "../styles/TableStyles";
import { Button } from "../vibes";
import {
  fetchCategories,
  createCategory,
  deleteCategory,
  updateCategory,
} from "../services/api";
import CategoryTable from "../components/CategoryTable";
import type { Category, CategoryFormData } from "../types";

type ConfirmAction = "update" | "delete" | null;

const CategoriesPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [pageError, setPageError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [selectedRowId, setSelectedRowId] = useState<number | null>(null);
  const [formError, setFormError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingFormData, setPendingFormData] =
    useState<CategoryFormData | null>(null);

  const isConfirmOpen = confirmAction !== null;

  const loadCategories = async () => {
    try {
      setLoading(true);
      setPageError("");

      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      setPageError(
        error instanceof Error ? error.message : "Failed to load categories.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);
  
  const handleSubmitCategory = async (data: CategoryFormData) => {
    try {
      setFormError("");

      await createCategory(data);
      setIsModalOpen(false);
      setSelectedCategory(null);
      setSelectedRowId(null);
      await loadCategories();

      return true;
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Failed to save category.",
      );
      return false;
    }
  };

  const handleConfirmAction = async () => {
    try {
      if (confirmAction === "delete") {
        if (!selectedCategory) return;

        await deleteCategory(selectedCategory.id);
      }

      if (confirmAction === "update") {
        if (!selectedCategory || !pendingFormData) return;

        await updateCategory(selectedCategory.id, pendingFormData);
      }

      setConfirmAction(null);
      setPendingFormData(null);
      setIsModalOpen(false);
      setSelectedCategory(null);
      setSelectedRowId(null);
      await loadCategories();
    } catch (error) {
      setConfirmAction(null);
      setFormError(
        error instanceof Error
          ? error.message
          : confirmAction === "delete"
            ? "Failed to delete category."
            : "Failed to update category.",
      );
    }
  };

  const handleRowDoubleClick = (category: Category) => {
    setSelectedCategory(category);
    setFormError("");
    setIsModalOpen(true);
  };

  const handleOpenAddModal = () => {
    setSelectedCategory(null);
    setPendingFormData(null);
    setFormError("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCategory(null);
    setPendingFormData(null);
    setFormError("");
  };

  const handleOpenDeleteConfirm = () => {
    setConfirmAction("delete");
  };

  const handleCloseConfirm = () => {
    setConfirmAction(null);
  };
  const handleUpdateRequest = async (data: CategoryFormData) => {
    setPendingFormData(data);
    setConfirmAction("update");
    return false;
  };

  const confirmConfig =
    confirmAction === "delete"
      ? {
          title: "Confirm Delete",
          message: (
            <>
              Are you sure you want to delete{" "}
              <strong>{selectedCategory?.name}</strong>?
            </>
          ),
          confirmLabel: "Delete",
          confirmVariant: "danger" as const,
        }
      : {
          title: "Confirm Update",
          message: (
            <>
              You are about to edit an existing category row for{" "}
              <strong>{selectedCategory?.name}</strong>. Do you want to
              continue?
            </>
          ),
          confirmLabel: "Update",
          confirmVariant: "primary" as const,
        };

  return (
    <div style={pageStyles.page}>
      <div style={pageStyles.header}>
        <div style={pageStyles.leftHeader}>
          <h1 style={pageStyles.title}>Categories</h1>
        </div>

        <Button variant="primary" onClick={handleOpenAddModal}>
          Add Category
        </Button>
      </div>

      {pageError ? (
        <div
          style={{
            ...tableStyles.empty,
            marginTop: "32px",
            color: "red",
            border: "1px solid red",
            borderRadius: "8px",
          }}
        >
          {pageError}
        </div>
      ) : loading ? (
        <div style={pageStyles.loading}>Loading...</div>
      ) : categories.length === 0 ? (
        <div style={{ ...tableStyles.table, marginTop: "32px" }}>
          <div style={tableStyles.empty}>
            No categories found. Add your first category to get started!
          </div>
        </div>
      ) : (
        <CategoryTable
          categories={categories}
          selectedRowId={selectedRowId}
          currentPage={currentPage}
          isModalOpen={isModalOpen}
          isConfirmOpen={isConfirmOpen}
          selectedCategory={selectedCategory}
          formError={formError}
          confirmTitle={confirmConfig.title}
          confirmMessage={confirmConfig.message}
          confirmLabel={confirmConfig.confirmLabel}
          confirmVariant={confirmConfig.confirmVariant}
          onSelectRow={setSelectedRowId}
          onRowDoubleClick={handleRowDoubleClick}
          onPageChange={setCurrentPage}
          onCloseModal={handleCloseModal}
          onCloseConfirm={handleCloseConfirm}
          onOpenConfirm={handleOpenDeleteConfirm}
          onConfirmAction={handleConfirmAction}
          onSubmitCategory={handleSubmitCategory}
          onUpdateRequest={handleUpdateRequest}
        />
      )}
    </div>
  );
};

export default CategoriesPage;
