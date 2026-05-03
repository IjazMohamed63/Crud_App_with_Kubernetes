import React, { useState, useEffect } from 'react';

/**
 * UserForm Component
 * Handles adding and editing users
 * Props:
 *   - onSubmit: function to call when form is submitted
 *   - isEditing: boolean indicating if we're editing a user
 *   - editingUser: the user object being edited (null if adding)
 *   - onCancel: function to cancel editing
 */
function UserForm({ onSubmit, isEditing, editingUser, onCancel }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // When editing user changes, populate form with their data
  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
    } else {
      setName('');
      setEmail('');
    }
  }, [editingUser]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!name.trim() || !email.trim()) {
      alert('Please fill in all fields');
      return;
    }

    // Call the onSubmit prop with form data
    onSubmit(name, email);
    
    // Clear form
    setName('');
    setEmail('');
  };

  return (
    <div className="card">
      <div className="card-header bg-info">
        <h5 className="mb-0">{isEditing ? 'Edit User' : 'Add New User'}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          {/* Name Input Field */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter user name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email Input Field */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter user email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Form Buttons */}
          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Update User' : 'Add User'}
            </button>
            {isEditing && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  onCancel();
                  setName('');
                  setEmail('');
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

export default UserForm;
