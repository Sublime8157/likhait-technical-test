import { TextField, Button, CheckBox } from "../vibes";
import { useCategoryForm, CategoryFormData } from "../hooks/useCategoryForm";

interface CategoriesFormProps {
  initialData?: Partial<CategoryFormData>;
  onSubmit: (data: CategoryFormData) => Promise<boolean | void>;
  onCancel?: () => void;
  onDelete?: () => Promise<void> | void;
  submitLabel?: string;
}

export function CategoriesForm({
  initialData,
  onSubmit,
  onCancel,
  onDelete,
  submitLabel = "Add Category",
}: CategoriesFormProps) {
  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useCategoryForm({
      initialData,
      onSubmit,
    });

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <TextField
        label="Category Name"
        placeholder="Enter category name"
        value={formData.name}
        onChange={(e) => handleChange("name", e.target.value)}
        error={errors.name}
        fullWidth
        required
      />

      <CheckBox
        label="Active"
        checked={formData.active}
        onChange={(e) => handleChange("active", e.target.checked)}
      />

      <div style={buttonGroupStyle}>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>

        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}

        {onDelete && (
          <Button
            type="button"
            variant="danger"
            onClick={onDelete}
            disabled={isSubmitting}
          >
            Delete
          </Button>
        )}
      </div>
    </form>
  );
}