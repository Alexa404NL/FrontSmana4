import React, { useState, useEffect } from "react";
import { getBudgets, deleteBudget } from "../services/api";
import BudgetItem from "./BudgetItem";
import BudgetForm from "./BudgetForm";

const BudgetList = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const data = await getBudgets();
      setBudgets(data);
      setError(null);
    } catch (err) {
      setError("Error al cargar los presupuestos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este presupuesto?")) {
      try {
        await deleteBudget(id);
        setBudgets(budgets.filter((b) => b.id !== id));
      } catch (err) {
        setError("Error al eliminar el presupuesto");
      }
    }
  };

  const handleEdit = (id) => setEditingId(id);
  const handleCancelEdit = () => setEditingId(null);
  const handleFormSubmit = () => {
    fetchBudgets();
    setEditingId(null);
  };

  if (loading) return <div>Cargando presupuestos...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="budget-list">
      <h2>Lista de Presupuestos</h2>
      {!editingId && (
        <div className="new-budget">
          <h3>Agregar Nuevo Presupuesto</h3>
          <BudgetForm onSubmitSuccess={handleFormSubmit} />
        </div>
      )}
      <div className="budgets">
        {budgets.length === 0 ? (
          <p>No hay presupuestos registrados.</p>
        ) : (
          budgets.map((budget) => (
            <div key={budget.id}>
              {editingId === budget.id ? (
                <div className="edit-form">
                  <h3>Editar Presupuesto</h3>
                  <BudgetForm
                    budget={budget}
                    onSubmitSuccess={handleFormSubmit}
                    onCancel={handleCancelEdit}
                  />
                </div>
              ) : (
                <BudgetItem
                  budget={budget}
                  onDelete={() => handleDelete(budget.id)}
                  onEdit={() => handleEdit(budget.id)}
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BudgetList;
