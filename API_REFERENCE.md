# API Reference & Documentation

## Overview

The CRUD backend provides a complete REST API for managing users. This document outlines all available endpoints, their usage, and example requests/responses.

## Base URL

- **Development (Docker Compose)**: `http://localhost:5000`
- **Kubernetes**: `http://backend-service:5000`
- **Production**: `https://api.yourdomain.com`

## Authentication

Currently, no authentication is required. In production, implement JWT tokens or API keys.

---

## Endpoints

### 1. Health Check

**Check if the backend is running and healthy.**

```
GET /health
```

**Response:**
```json
{
  "status": "healthy"
}
```

**Status Code**: 200

**Use Case**: Used by Kubernetes for liveness/readiness probes.

---

### 2. Get All Users

**Retrieve a list of all users in the database.**

```
GET /users
```

**Parameters**: None

**Response (Success - 200):**
```json
{
  "success": true,
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "created_at": "2024-01-16T14:45:30Z",
      "updated_at": "2024-01-16T14:45:30Z"
    }
  ]
}
```

**Response (Error - 500):**
```json
{
  "success": false,
  "error": "Database connection error"
}
```

**Example (curl):**
```bash
curl http://localhost:5000/users
```

**Example (JavaScript/Fetch):**
```javascript
fetch('http://backend-service:5000/users')
  .then(response => response.json())
  .then(data => console.log(data.users));
```

**Example (Python):**
```python
import requests
response = requests.get('http://localhost:5000/users')
users = response.json()['users']
```

---

### 3. Create User

**Add a new user to the database.**

```
POST /users
```

**Request Body:**
```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "created_at": "2024-01-17T09:15:00Z",
    "updated_at": "2024-01-17T09:15:00Z"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "error": "Name and email are required"
}
```

**Response (Error - 500):**
```json
{
  "success": false,
  "error": "Database error"
}
```

**Status Codes**:
- 201: User created successfully
- 400: Bad request (missing required fields)
- 500: Server error

**Example (curl):**
```bash
curl -X POST http://localhost:5000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Johnson","email":"alice@example.com"}'
```

**Example (JavaScript/Fetch):**
```javascript
fetch('http://backend-service:5000/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Alice Johnson',
    email: 'alice@example.com'
  })
})
.then(response => response.json())
.then(data => console.log(data.user));
```

**Example (Python):**
```python
import requests
response = requests.post('http://localhost:5000/users', json={
  'name': 'Alice Johnson',
  'email': 'alice@example.com'
})
user = response.json()['user']
```

---

### 4. Update User

**Update an existing user's information.**

```
PUT /users/:id
```

**URL Parameters**:
- `id` (required): MongoDB ObjectId of the user

**Request Body:**
```json
{
  "name": "Alice J. Johnson",
  "email": "alice.johnson@example.com"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Alice J. Johnson",
    "email": "alice.johnson@example.com",
    "created_at": "2024-01-17T09:15:00Z",
    "updated_at": "2024-01-17T10:45:30Z"
  }
}
```

**Response (Error - 404):**
```json
{
  "success": false,
  "error": "User not found"
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "error": "Name and email are required"
}
```

**Status Codes**:
- 200: User updated successfully
- 400: Bad request
- 404: User not found
- 500: Server error

**Example (curl):**
```bash
curl -X PUT http://localhost:5000/users/507f1f77bcf86cd799439013 \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice J. Johnson","email":"alice.johnson@example.com"}'
```

**Example (JavaScript/Fetch):**
```javascript
fetch('http://backend-service:5000/users/507f1f77bcf86cd799439013', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Alice J. Johnson',
    email: 'alice.johnson@example.com'
  })
})
.then(response => response.json())
.then(data => console.log(data.user));
```

---

### 5. Delete User

**Remove a user from the database.**

```
DELETE /users/:id
```

**URL Parameters**:
- `id` (required): MongoDB ObjectId of the user

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

**Response (Error - 404):**
```json
{
  "success": false,
  "error": "User not found"
}
```

**Status Codes**:
- 200: User deleted successfully
- 404: User not found
- 500: Server error

**Example (curl):**
```bash
curl -X DELETE http://localhost:5000/users/507f1f77bcf86cd799439013
```

**Example (JavaScript/Fetch):**
```javascript
fetch('http://backend-service:5000/users/507f1f77bcf86cd799439013', {
  method: 'DELETE'
})
.then(response => response.json())
.then(data => console.log(data.message));
```

**Example (Python):**
```python
import requests
response = requests.delete('http://localhost:5000/users/507f1f77bcf86cd799439013')
result = response.json()
```

---

## Error Handling

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

**Common HTTP Status Codes**:
- `200`: OK - Request successful
- `201`: Created - Resource created successfully
- `400`: Bad Request - Invalid input
- `404`: Not Found - Resource doesn't exist
- `500`: Internal Server Error - Server error

---

## Data Formats

### User Object

```typescript
interface User {
  _id: string;              // MongoDB ObjectId as string
  name: string;             // User's full name
  email: string;            // User's email address
  created_at: ISO8601;      // Timestamp when user was created
  updated_at: ISO8601;      // Timestamp when user was last updated
}
```

### Standard Response

```typescript
interface SuccessResponse {
  success: true;
  user?: User;              // Single user (for create/update)
  users?: User[];           // Multiple users (for list)
  message?: string;         // Optional message
}

interface ErrorResponse {
  success: false;
  error: string;            // Error description
}
```

---

## Rate Limiting

Currently not implemented. Production systems should implement rate limiting (e.g., 100 requests per minute per IP).

---

## CORS Support

The API supports Cross-Origin Resource Sharing (CORS). Requests from any origin are allowed.

---

## Pagination

Currently not implemented. For large datasets, consider implementing pagination:

```
GET /users?page=1&limit=20
```

---

## Sorting & Filtering

Currently not implemented. Future enhancements could include:

```
GET /users?sort=name&order=asc
GET /users?search=john@example.com
```

---

## Database Fields

MongoDB document structure:

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": ISODate("2024-01-15T10:30:00Z"),
  "updated_at": ISODate("2024-01-15T10:30:00Z")
}
```

---

## Testing the API

### Using Postman

1. Create a new request
2. Set method to GET/POST/PUT/DELETE
3. Enter URL: `http://localhost:5000/users`
4. For POST/PUT: Add JSON body in "Body" tab
5. Click "Send"

### Using curl

```bash
# Get all users
curl http://localhost:5000/users

# Create user
curl -X POST http://localhost:5000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com"}'

# Update user
curl -X PUT http://localhost:5000/users/{id} \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","email":"updated@example.com"}'

# Delete user
curl -X DELETE http://localhost:5000/users/{id}
```

---

## Troubleshooting

### Connection Refused
- Ensure backend is running: `kubectl get pods -l component=backend`
- Check if service is exposed: `kubectl get svc backend-service`

### 404 Not Found
- Verify endpoint URL is correct
- Check that user ID exists: `GET /users`

### CORS Errors
- API should allow CORS from all origins
- Check frontend is sending correct requests

### Database Errors
- Verify MongoDB is running: `kubectl get pods -l component=database`
- Check backend logs: `kubectl logs -l component=backend`
