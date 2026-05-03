import React, { useState, useEffect } from 'react';

/**
 * TodoForm Component
 * Handles adding and editing todos
 * Props:
 *   - onSubmit: function to call when form is submitted
 *   - isEditing: boolean indicating if we're editing a todo
 *   - editingTodo: the todo object being edited (null if adding)
 *   - onCancel: function to cancel editing
 */
function TodoForm({ onSubmit, isEditing, editingTodo, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // When editing todo changes, populate form with its data
  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingTodo]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!title.trim()) {
      alert('Please provide a title');
      return;
    }

    // Call the onSubmit prop with form data
    onSubmit(title, description);
    
    // Clear form
    setTitle('');
    setDescription('');
  };

  return (
    <div className="card">
      <div className="card-header bg-success text-white">
        <h5 className="mb-0">{isEditing ? 'Edit Todo' : 'Add New Todo'}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          {/* Title Input Field */}
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              id="title"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description Input Field */}
          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              className="form-control"
              id="description"
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />
          </div>

          {/* Form Buttons */}
          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-success">
              {isEditing ? 'Update Todo' : 'Add Todo'}
            </button>
            {isEditing && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  onCancel();
                  setTitle('');
                  setDescription('');
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;
