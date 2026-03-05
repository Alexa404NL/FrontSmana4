import React, { useState, useEffect } from "react";
import { createBudget, updateBudget } from "../services/api.js";

const BudgetForm = ({ budget, onSubmitSuccess, onCancel }) => {
  const [formData, setFormData] = useState({ name: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (budget) setFormData({ name: budget.name || "" });
  }, [budget]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError("El nombre es obligatorio");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      if (budget) {
        await updateBudget(budget.id, formData);
      } else {
        await createBudget(formData);
      }
      setFormData({ name: "" });
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (err) {
      setError("Error al guardar el presupuesto");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="budget-form">
      {error && <div className="error">{error}</div>}
      <div className="form-group">
        <label htmlFor="name">Nombre*:</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={submitting}
          required
        />
      </div>
      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? "Guardando..." : budget ? "Actualizar" : "Crear"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={submitting}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default BudgetForm;
