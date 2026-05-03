import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import './App.css';

import UserForm from './components/UserForm';
import UserList from './components/UserList';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

const API_BASE = process.env.REACT_APP_API_URL || '/api';
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || '/';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [users, setUsers] = useState([]);
  const [todos, setTodos] = useState([]);
  const [message, setMessage] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [socket, setSocket] = useState(null);
  const navigate = useNavigate();

  // Setup Axios interceptor to always attach token
  useEffect(() => {
    axios.interceptors.request.use(config => {
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });
  }, [token]);

  // Connect to Socket.IO when token exists
  useEffect(() => {
    if (token) {
      const newSocket = io(SOCKET_URL);
      setSocket(newSocket);
      
      newSocket.on('todo_added', (todo) => setTodos(prev => [...prev, todo]));
      newSocket.on('todo_updated', (updatedTodo) => setTodos(prev => prev.map(t => t._id === updatedTodo._id ? updatedTodo : t)));
      newSocket.on('todo_deleted', (data) => setTodos(prev => prev.filter(t => t._id !== data.id)));
      
      newSocket.on('user_added', (newUser) => setUsers(prev => [...prev, newUser]));
      newSocket.on('user_updated', (updatedUser) => setUsers(prev => prev.map(u => u._id === updatedUser._id ? updatedUser : u)));
      newSocket.on('user_deleted', (data) => setUsers(prev => prev.filter(u => u._id !== data.id)));

      return () => newSocket.close();
    }
  }, [token]);

  // Fetch initial data
  useEffect(() => {
    if (token) {
      fetchUsers();
      fetchTodos();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/users`);
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      if (error.response?.status === 401) handleLogout();
    } finally {
      setLoading(false);
    }
  };

  const fetchTodos = async () => {
    try {
      const response = await axios.get(`${API_BASE}/todos`);
      setTodos(response.data.todos || []);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleAddUser = async (name, email) => {
    try {
      await axios.post(`${API_BASE}/users`, { name, email });
      setMessage('User added successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to add user.');
    }
  };

  const handleUpdateUser = async (id, name, email) => {
    try {
      await axios.put(`${API_BASE}/users/${id}`, { name, email });
      setEditingUser(null);
      setMessage('User updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update user.');
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`${API_BASE}/users/${id}`);
      setMessage('User deleted successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to delete user.');
    }
  };

  const handleAddTodo = async (title, description) => {
    try {
      await axios.post(`${API_BASE}/todos`, { title, description });
      setMessage('Todo added successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to add todo.');
    }
  };

  const handleUpdateTodo = async (id, title, description, completed) => {
    try {
      await axios.put(`${API_BASE}/todos/${id}`, { title, description, completed });
      setEditingTodo(null);
      setMessage('Todo updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update todo.');
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await axios.delete(`${API_BASE}/todos/${id}`);
      setMessage('Todo deleted successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to delete todo.');
    }
  };

  const handleToggleTodoComplete = async (todo) => {
    handleUpdateTodo(todo._id, todo.title, todo.description, !todo.completed);
  };

  return (
    <div className="app">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/dashboard">Management System</Link>
          {token && (
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/todos">Todos</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/users">Users</Link>
                </li>
              </ul>
              <div className="d-flex align-items-center">
                <span className="text-light me-3">Welcome, {user?.name}</span>
                <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="container mt-4">
        {message && (
          <div className={`alert ${message.includes('Failed') ? 'alert-danger' : 'alert-success'} alert-dismissible fade show`} role="alert">
            {message}
            <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
          </div>
        )}

        <Routes>
          <Route path="/login" element={!token ? <Login setToken={setToken} setUser={setUser} /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!token ? <Register /> : <Navigate to="/dashboard" />} />
          
          <Route path="/dashboard" element={token ? <Dashboard token={token} /> : <Navigate to="/login" />} />
          
          <Route path="/todos" element={token ? (
            <div className="row">
              <div className="col-md-4">
                <TodoForm 
                  onSubmit={editingTodo ? 
                    (title, desc) => handleUpdateTodo(editingTodo._id, title, desc, editingTodo.completed) :
                    handleAddTodo
                  }
                  isEditing={!!editingTodo}
                  editingTodo={editingTodo}
                  onCancel={() => setEditingTodo(null)}
                />
              </div>
              <div className="col-md-8">
                <TodoList 
                  todos={todos} 
                  onDelete={handleDeleteTodo}
                  onEdit={setEditingTodo}
                  onToggleComplete={handleToggleTodoComplete}
                />
              </div>
            </div>
          ) : <Navigate to="/login" />} />
          
          <Route path="/users" element={token ? (
            <div className="row">
              <div className="col-md-4">
                <UserForm 
                  onSubmit={editingUser ? 
                    (name, email) => handleUpdateUser(editingUser._id, name, email) :
                    handleAddUser
                  }
                  isEditing={!!editingUser}
                  editingUser={editingUser}
                  onCancel={() => setEditingUser(null)}
                />
              </div>
              <div className="col-md-8">
                <UserList 
                  users={users} 
                  onDelete={handleDeleteUser}
                  onEdit={setEditingUser}
                />
              </div>
            </div>
          ) : <Navigate to="/login" />} />

          <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
