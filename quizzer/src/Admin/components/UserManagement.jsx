import React, { useState, useEffect } from "react";
import "../styles/global.css";

const UserManagement = ({ onUserChange }) => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "STUDENT",
    firstName: "",
    lastName: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/users");
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
        // Notify parent component about user changes
        if (onUserChange) {
          onUserChange(data);
        }
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingUser) {
        // Update existing user
        const response = await fetch(`http://localhost:8080/api/auth/users/${editingUser.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...newUser,
            id: editingUser.id
          }),
        });

        if (response.ok) {
          alert("User updated successfully!");
          setShowModal(false);
          setEditingUser(null);
          resetForm();
          fetchUsers();
        } else {
          alert("Failed to update user.");
        }
      } else {
        // Create new user
        const response = await fetch("http://localhost:8080/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        });

        if (response.ok) {
          alert("User created successfully!");
          setShowModal(false);
          resetForm();
          fetchUsers();
        } else {
          alert("Failed to create user. Username or email might already exist.");
        }
      }
    } catch (error) {
      console.error("User operation error:", error);
      alert("Error saving user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setNewUser({
      username: "",
      email: "",
      password: "",
      role: "STUDENT",
      firstName: "",
      lastName: "",
    });
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setNewUser({
      username: user.username,
      email: user.email,
      password: "", // Don't prefill password for security
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
    resetForm();
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const response = await fetch(`http://localhost:8080/api/auth/users/${userId}`, {
          method: "DELETE",
        });
        if (response.ok) {
          alert("User deleted successfully!");
          fetchUsers();
        } else {
          alert("Failed to delete user.");
        }
      } catch (error) {
        console.error("Delete user error:", error);
        alert("Error deleting user.");
      }
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "ADMIN":
        return "#e74c3c";
      case "TEACHER":
        return "#3498db";
      case "STUDENT":
        return "#2ecc71";
      default:
        return "#95a5a6";
    }
  };

  return (
    <div className="user-management">
      <div className="user-management-header">
        <h2>User Management</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          Add New User
        </button>
      </div>

      <div className="users-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-info">
              <h3>{user.firstName} {user.lastName}</h3>
              <p className="username">@{user.username}</p>
              <p className="email">{user.email}</p>
              <span 
                className="role-badge"
                style={{ backgroundColor: getRoleColor(user.role) }}
              >
                {user.role}
              </span>
            </div>
            <div className="user-actions">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => handleEditUser(user)}
                style={{ marginRight: '0.5rem' }}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDeleteUser(user.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingUser ? 'Edit User' : 'Add New User'}</h3>
              <button
                className="close-btn"
                onClick={handleCloseModal}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateUser} className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    value={newUser.firstName}
                    onChange={(e) =>
                      setNewUser({ ...newUser, firstName: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    value={newUser.lastName}
                    onChange={(e) =>
                      setNewUser({ ...newUser, lastName: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    value={newUser.username}
                    onChange={(e) =>
                      setNewUser({ ...newUser, username: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) =>
                      setNewUser({ ...newUser, email: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Password {editingUser && "(leave empty to keep current)"}</label>
                  <input
                    type="password"
                    value={newUser.password}
                    onChange={(e) =>
                      setNewUser({ ...newUser, password: e.target.value })
                    }
                    required={!editingUser}
                    placeholder={editingUser ? "Leave empty to keep current password" : "Enter password"}
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select
                    value={newUser.role}
                    onChange={(e) =>
                      setNewUser({ ...newUser, role: e.target.value })
                    }
                  >
                    <option value="STUDENT">Student</option>
                    <option value="TEACHER">Teacher</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (editingUser ? "Updating..." : "Creating...") : (editingUser ? "Update User" : "Create User")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
