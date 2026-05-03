import React from 'react';

/**
 * UserList Component
 * Displays list of all users with edit/delete buttons
 * Props:
 *   - users: array of user objects
 *   - onDelete: function to call when delete button is clicked
 *   - onEdit: function to call when edit button is clicked
 */
function UserList({ users, onDelete, onEdit }) {
  // Handle delete with confirmation
  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      onDelete(id);
    }
  };

  return (
    <div className="card">
      <div className="card-header bg-info">
        <h5 className="mb-0">Users List ({users.length})</h5>
      </div>
      <div className="card-body">
        {users.length === 0 ? (
          <p className="text-muted">No users found. Add a new user to get started!</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Render each user as a table row */}
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      {/* Edit Button */}
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => onEdit(user)}
                      >
                        Edit
                      </button>
                      
                      {/* Delete Button */}
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(user._id, user.name)}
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

export default UserList;
