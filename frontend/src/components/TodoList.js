import React from 'react';

/**
 * TodoList Component
 * Displays list of all todos with edit/delete/complete buttons
 * Props:
 *   - todos: array of todo objects
 *   - onDelete: function to call when delete button is clicked
 *   - onEdit: function to call when edit button is clicked
 *   - onToggleComplete: function to toggle completion status
 */
function TodoList({ todos, onDelete, onEdit, onToggleComplete }) {
  // Handle delete with confirmation
  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      onDelete(id);
    }
  };

  return (
    <div className="card mt-4 mt-md-0">
      <div className="card-header bg-success text-white">
        <h5 className="mb-0">Todos List ({todos.length})</h5>
      </div>
      <div className="card-body">
        {todos.length === 0 ? (
          <p className="text-muted">No todos found. Add a new task to get started!</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Task</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Render each todo as a table row */}
                {todos.map((todo) => (
                  <tr key={todo._id} className={todo.completed ? 'table-light' : ''}>
                    <td className="text-center">
                      <input 
                        type="checkbox" 
                        className="form-check-input" 
                        style={{ transform: 'scale(1.5)' }}
                        checked={todo.completed} 
                        onChange={() => onToggleComplete(todo)}
                      />
                    </td>
                    <td style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                      <strong>{todo.title}</strong>
                    </td>
                    <td style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                      {todo.description}
                    </td>
                    <td>
                      {/* Edit Button */}
                      <button
                        className="btn btn-sm btn-warning me-2 mb-1 mb-md-0"
                        onClick={() => onEdit(todo)}
                      >
                        Edit
                      </button>
                      
                      {/* Delete Button */}
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(todo._id, todo.title)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoList;
