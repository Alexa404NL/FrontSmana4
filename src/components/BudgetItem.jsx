import React from "react";

const BudgetItem = ({ budget, onEdit, onDelete }) => {
  return (
    <div className="budget-item">
      <div className="budget-info">
        <h3>{budget.name}</h3>
      </div>
      <div className="budget-actions">
        <button onClick={onEdit} className="edit-btn">
          Editar
        </button>
        <button onClick={onDelete} className="delete-btn">
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default BudgetItem;
