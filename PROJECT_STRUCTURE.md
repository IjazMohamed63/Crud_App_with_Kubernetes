# Project Structure & File Explanation

Complete guide to understanding the project structure and purpose of each file.

## 📁 Project Root

```
fullstack-crud-app/
├── README.md                      # Main project documentation
├── SETUP_GUIDE.md                 # First-time setup instructions
├── KUBECTL_REFERENCE.md           # Quick kubectl command reference
├── API_REFERENCE.md               # Complete API documentation
├── PROJECT_STRUCTURE.md           # This file
├── docker-compose.yml             # Docker Compose configuration (local dev)
├── deploy.sh                      # Automated deployment script (Linux/macOS)
├── deploy.bat                     # Automated deployment script (Windows)
├── .gitignore                     # Git ignore rules
│
├── frontend/                      # React Frontend Application
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── UserForm.js       # Form component for add/edit users
│   │   │   └── UserList.js       # Table component to display users
│   │   ├── App.js                # Main app component with CRUD logic
│   │   ├── App.css               # App styling
│   │   ├── index.js              # React entry point
│   │   └── index.css             # Global styles
│   ├── Dockerfile                # Docker image for frontend
│   ├── nginx.conf                # Nginx configuration
│   └── package.json              # Node.js dependencies
│
├── backend/                       # Python Flask REST API
│   ├── app.py                    # Main Flask application
│   ├── Dockerfile                # Docker image for backend
│   └── requirements.txt          # Python dependencies
│
└── k8s/                          # Kubernetes Manifests
    ├── frontend-deployment.yaml  # Frontend Deployment & Service
    ├── backend-deployment.yaml   # Backend Deployment & Service
    └── mongodb-deployment.yaml   # MongoDB Deployment & Service
```

---

## 📄 Root Level Files

### README.md
**Purpose**: Main project documentation
**Contents**:
- Project overview
- Quick start guide
- Docker build instructions
- Kubernetes deployment steps
- Service communication details
- API endpoints summary
- Troubleshooting guide
- Technology stack
- Feature list

**When to read**: First time setting up the project

---

### SETUP_GUIDE.md
**Purpose**: Detailed first-time setup instructions
**Contents**:
- System requirements
- Tool installation (Docker, kubectl, kind)
- Git setup
- First deployment options (Docker Compose vs Kubernetes)
- Installation verification
- Common issues and solutions
- Next steps

**When to read**: Before first setup

---

### KUBECTL_REFERENCE.md
**Purpose**: Quick reference for kubectl commands
**Contents**:
- Common kubectl commands organized by category
- Examples for each command
- Useful bash aliases
- Tips and tricks

**When to read**: While working with Kubernetes

---

### API_REFERENCE.md
**Purpose**: Complete REST API documentation
**Contents**:
- Base URL information
- All endpoints with request/response examples
- Parameter descriptions
- Error handling
- Data format specifications
- Testing examples (curl, JavaScript, Python)
- Troubleshooting

**When to read**: When developing frontend or testing API

---

### docker-compose.yml
**Purpose**: Docker Compose configuration for local development
**Contents**:
- MongoDB service definition
- Backend service definition
- Frontend service definition
- Volume configuration
- Network setup
- Health checks
- Environment variables

**When to use**: For quick local testing without Kubernetes

**Command**: `docker-compose up -d`

---

### deploy.sh (Linux/macOS)
**Purpose**: Automated Kubernetes deployment script
**Contains**:
- Cluster creation
- Image building
- Image loading into kind
- Service deployment
- Status verification

**When to use**: For quick deployment on Linux/macOS

**Command**: `chmod +x deploy.sh && ./deploy.sh`

---

### deploy.bat (Windows)
**Purpose**: Automated Kubernetes deployment script for Windows
**Contains**: Same steps as deploy.sh but for Windows Batch

**When to use**: For quick deployment on Windows

**Command**: `.\deploy.bat`

---

### .gitignore
**Purpose**: Specifies files to ignore in Git
**Includes**:
- node_modules/
- __pycache__/
- .env files
- IDE configurations
- Build artifacts
- Logs

---

## 🎨 Frontend Files

### frontend/public/index.html
**Purpose**: HTML template for React app
**Contains**:
- Head metadata (title, icons, viewport)
- Bootstrap CSS CDN link
- Root div for React mounting
- Bootstrap JS CDN link

**Not to edit**: Usually (unless changing meta tags)

---

### frontend/src/index.js
**Purpose**: React entry point
**Contains**:
- React DOM initialization
- App component rendering

**Code changes**: Rarely needed

---

### frontend/src/App.js
**Purpose**: Main React component
**Contains**:
- CRUD state management (users, messages, editing)
- API calls to backend (GET, POST, PUT, DELETE)
- UI layout with form and list
- Success/error message handling
- Loading states

**Key features**:
- Fetch users on component mount
- Add, update, delete functionality
- Message display with auto-dismiss
- Error handling

---

### frontend/src/App.css
**Purpose**: App styling
**Contains**:
- Main app container styles
- Navigation bar styling
- Container styling

---

### frontend/src/components/UserForm.js
**Purpose**: React component for user form
**Contains**:
- Form inputs for name and email
- Form submission handling
- Add vs Edit mode switching
- Input validation

**Props**:
- `onSubmit`: Function called on form submission
- `isEditing`: Boolean for edit mode
- `editingUser`: User object being edited
- `onCancel`: Function to cancel editing

---

### frontend/src/components/UserList.js
**Purpose**: React component for displaying users
**Contains**:
- User list table
- Edit button (highlights user for editing)
- Delete button (with confirmation)
- Empty state message

**Props**:
- `users`: Array of user objects
- `onDelete`: Function to call on delete
- `onEdit`: Function to call on edit

---

### frontend/src/index.css
**Purpose**: Global CSS styles
**Contains**: Default styles for body and code elements

---

### frontend/Dockerfile
**Purpose**: Docker image configuration for frontend
**Details**:
- Multi-stage build (builder stage + nginx stage)
- Build stage: Installs dependencies, runs npm build
- Runtime stage: Serves built files with Nginx
- Exposes port 80

---

### frontend/nginx.conf
**Purpose**: Nginx configuration for serving React app
**Contains**:
- Listen port 80
- Static file serving
- React routing (SPA)
- API proxy configuration

---

### frontend/package.json
**Purpose**: Node.js project configuration
**Contains**:
- Project metadata
- Dependencies (React, axios, etc.)
- NPM scripts (build, start, test)
- ESLint configuration
- Browser compatibility targets

---

## 🔧 Backend Files

### backend/app.py
**Purpose**: Flask REST API application
**Contains**:
- Flask app initialization
- CORS configuration
- MongoDB connection
- API route handlers:
  - GET /health (health check)
  - GET /users (list all)
  - POST /users (create)
  - PUT /users/:id (update)
  - DELETE /users/:id (delete)
- Error handlers
- Database operations

**Key features**:
- Comprehensive comments explaining each section
- Proper error handling
- JSON responses
- MongoDB ObjectId conversion
- Datetime tracking (created_at, updated_at)

---

### backend/Dockerfile
**Purpose**: Docker image configuration for backend
**Details**:
- Base image: python:3.11-slim
- Installs Python dependencies
- Exposes port 5000
- Health check endpoint
- Uses Gunicorn for production

---

### backend/requirements.txt
**Purpose**: Python dependencies specification
**Contains**:
- Flask and Werkzeug (web framework)
- flask-cors (CORS support)
- pymongo (MongoDB driver)
- python-dotenv (environment variables)
- gunicorn (production server)

---

## ☸️ Kubernetes Files

### k8s/frontend-deployment.yaml
**Purpose**: Kubernetes deployment for frontend
**Contains**:

**Deployment section**:
- Replica count (2)
- Container configuration
- Port mappings
- Resource requests/limits
- Health probes (startup, liveness, readiness)

**Service section**:
- Type: NodePort (external access)
- Port mappings (80 internal → 30080 external)
- Pod selector

**Key aspects**:
- Nginx serving React app
- Pod auto-restart on failure
- Gradual rollout of updates
- Traffic load balancing

---

### k8s/backend-deployment.yaml
**Purpose**: Kubernetes deployment for backend
**Contains**:

**Deployment section**:
- Replica count (2)
- Container configuration
- Port 5000
- Environment variables:
  - PORT
  - MONGO_URL (connects to mongodb-service)
  - MONGO_DB
- Resource requests/limits
- Health probes (uses /health endpoint)

**Service section**:
- Type: ClusterIP (internal only)
- Port 5000
- Pod selector

**Key aspects**:
- Health checks every 20 seconds
- Startup probe waits up to 300 seconds
- Service DNS: backend-service:5000
- Only accessible from within cluster

---

### k8s/mongodb-deployment.yaml
**Purpose**: Kubernetes deployment for MongoDB database
**Contains**:

**PersistentVolumeClaim section**:
- 5GB storage request
- ReadWriteOnce access mode

**Deployment section**:
- Single replica (1)
- MongoDB 6.0 image
- Port 27017
- Volume mount for data persistence
- Environment variables for root user
- Resource limits
- Readiness probe

**Service section**:
- Type: ClusterIP
- Port 27017
- Pod selector

**Key aspects**:
- Data persists across pod restarts
- Service DNS: mongodb-service:27017
- Only accessible from within cluster
- Readiness probe checks MongoDB availability

---

## 🔄 Application Flow

### Request Flow: Adding a User

1. **User enters data in frontend form** (UserForm.js)
2. **Frontend calls API**: `POST http://backend-service:5000/users`
3. **Backend receives request** (app.py)
4. **Backend validates data** and inserts into MongoDB
5. **Backend returns user object** with MongoDB ID
6. **Frontend receives response** and adds to state
7. **Frontend re-renders list** to show new user (UserList.js)
8. **Success message displays** with auto-dismiss

### Service Communication:

```
Frontend Pod (port 80)
    ↓
Kubernetes Service: frontend-service (NodePort 30080)
    ↓ (internal HTTP)
Backend Service: backend-service:5000 (ClusterIP)
    ↓ (internal HTTP)
Backend Pod (port 5000)
    ↓ (internal connection)
MongoDB Service: mongodb-service:27017 (ClusterIP)
    ↓
MongoDB Pod (port 27017)
```

---

## 📊 Environment Variables

### Frontend
- `REACT_APP_BACKEND_URL`: Backend API URL
  - Development: `http://localhost:5000`
  - Kubernetes: `http://backend-service:5000`

### Backend
- `PORT`: Service port (default: 5000)
- `MONGO_URL`: MongoDB connection string
- `MONGO_DB`: Database name

### MongoDB (Kubernetes)
- `MONGO_INITDB_ROOT_USERNAME`: Root username
- `MONGO_INITDB_ROOT_PASSWORD`: Root password

---

## 🔐 Security Notes

**Current Implementation** (Development):
- No authentication required
- No HTTPS
- CORS allows all origins
- MongoDB auth disabled in Docker Compose

**Production Recommendations**:
- Implement JWT authentication
- Use HTTPS with TLS certificates
- Restrict CORS to specific origins
- Enable MongoDB authentication
- Use Kubernetes secrets for sensitive data
- Implement rate limiting
- Add request validation and sanitization
- Use API gateway for additional security
- Regular security audits

---

## 🚀 Deployment Checklist

### Before First Deployment:
- [ ] Install Docker
- [ ] Install kubectl
- [ ] Install kind (for local Kubernetes)
- [ ] Clone/download project
- [ ] Review README.md
- [ ] Check system requirements (8GB RAM minimum)

### During Deployment:
- [ ] Build Docker images successfully
- [ ] Load images into kind cluster
- [ ] Deploy MongoDB and wait for readiness
- [ ] Deploy Backend and verify health check
- [ ] Deploy Frontend and verify connectivity
- [ ] Test API endpoints
- [ ] Test UI functionality

### After Deployment:
- [ ] Verify all pods are running
- [ ] Check service status
- [ ] Test CRUD operations
- [ ] Review logs for errors
- [ ] Document any issues

---

## 📚 Where to Find Information

| Task | File | Section |
|------|------|---------|
| First time setup | SETUP_GUIDE.md | Main |
| Deploy to Kubernetes | README.md | Kubernetes Deployment |
| Quick kubectl tips | KUBECTL_REFERENCE.md | Full file |
| API documentation | API_REFERENCE.md | Endpoints |
| Troubleshooting | README.md | Troubleshooting |
| Technology stack | README.md | Technology Stack |
| Project structure | PROJECT_STRUCTURE.md | This file |

---

## 💡 Quick Commands

```bash
# Start with Docker Compose
docker-compose up -d

# Deploy to Kubernetes (Linux/macOS)
./deploy.sh

# Deploy to Kubernetes (Windows)
.\deploy.bat

# Check deployment status
kubectl get all

# View logs
kubectl logs -l component=backend -f

# Access application
# Docker Compose: http://localhost:3000
# Kubernetes: http://localhost:30080

# Cleanup
kubectl delete all --all
docker-compose down
```

---

## 🆘 When Something Goes Wrong

1. **Check what's running**: `kubectl get pods`
2. **Check logs**: `kubectl logs <pod-name>`
3. **Describe resource**: `kubectl describe pod <pod-name>`
4. **Check events**: `kubectl get events --sort-by='.lastTimestamp'`
5. **Test connectivity**: `kubectl exec -it <pod> -- /bin/bash`
6. **Refer to README.md** Troubleshooting section

---

This is a comprehensive, beginner-friendly project designed to teach full-stack development with Kubernetes. All code is well-commented and includes extensive documentation.
