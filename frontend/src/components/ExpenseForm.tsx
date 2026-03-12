/**
 * Form component for adding/editing expenses
 */

import React, { useState } from "react";
import { ExpenseFormData } from "../types";
import { EXPENSE_CATEGORIES } from "../constants/categories";
import { TextField, SelectBox, Button, Modal } from "../vibes";
import { useExpenseForm } from "../hooks/useExpenseForm";

interface ExpenseFormProps {
  initialData?: Partial<ExpenseFormData>;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function ExpenseForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Expense",
}: ExpenseFormProps) {
  const {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
  } = useExpenseForm({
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

  const categoryOptions = EXPENSE_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  }));

  // handle the validation for future dates
  const [showRestrictedInfo, setShowRestrictedInfo] = useState(false)
  const [date, setDate] = useState("");
  const today = new Date().toISOString().split("T")[0];

  const handleOnInput = (e: React.FocusEvent<HTMLInputElement>) => {
    setDate("")
    const value = e.target.value;

    if (value > today) {
      setShowRestrictedInfo(true);
      setDate(today)
    }

  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <TextField
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        value={formData.amount}
        onChange={(e) => handleChange("amount", e.target.value)}
        error={errors.amount}
        fullWidth
        required
      />

      <TextField
        label="Description"
        type="text"
        placeholder="Enter description"
        value={formData.description}
        onChange={(e) => handleChange("description", e.target.value)}
        error={errors.description}
        fullWidth
        required
      />

      <SelectBox
        label="Category"
        options={categoryOptions}
        value={formData.category}
        onChange={(e) => handleChange("category", e.target.value)}
        error={errors.category}
        fullWidth
        required
      />

      <TextField
        label="Date"
        type="date"
        value={date ?  date : formData.date}
        onChange={(e) => handleChange("date", e.target.value)}
        error={errors.date}
        onInput={handleOnInput}
        max={today}
        fullWidth
        required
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
        {showRestrictedInfo && (
          <Modal
            isOpen={showRestrictedInfo}
            onClose={() => setShowRestrictedInfo(false)}
            title="Date Restriction"
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <p style={{ margin: 0 }}>
                Selecting future dates are not allowed. Please select today or
                an earlier dates.
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "0.5rem",
                }}
              >
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => setShowRestrictedInfo(false)}
                >
                  OK
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </form>
  );
}
