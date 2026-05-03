# Full-Stack CRUD Application with Kubernetes

A complete full-stack CRUD application with React frontend, Flask backend, and MongoDB database, deployed on Kubernetes.

## 📋 Project Structure

```
fullstack-crud-app/
├── frontend/                    # React frontend application
│   ├── public/
│   │   └── index.html          # HTML template
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── UserForm.js     # Form for adding/editing users
│   │   │   └── UserList.js     # Display users in a table
│   │   ├── App.js              # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── Dockerfile              # Docker image for frontend
│   ├── nginx.conf              # Nginx configuration
│   └── package.json            # Node.js dependencies
│
├── backend/                     # Python Flask REST API
│   ├── app.py                  # Flask application
│   ├── Dockerfile              # Docker image for backend
│   └── requirements.txt        # Python dependencies
│
├── k8s/                        # Kubernetes manifests
│   ├── frontend-deployment.yaml
│   ├── backend-deployment.yaml
│   └── mongodb-deployment.yaml
│
└── README.md                   # This file
```

## 🚀 Quick Start (Local Development)

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for frontend development)
- Python 3.11+ (for backend development)
- MongoDB

### Run with Docker Compose (Easiest)

```bash
# In the project root directory
docker-compose up -d
```

Access the application at: `http://localhost:3000`

## 📦 Docker Build Instructions

### Build Frontend Image

```bash
cd frontend

# Build the Docker image
docker build -t frontend:latest .

# Run the container locally (for testing)
docker run -p 8080:80 frontend:latest
```

Access at: `http://localhost:8080`

### Build Backend Image

```bash
cd backend

# Build the Docker image
docker build -t backend:latest .

# Run the container locally (for testing)
docker run -p 5000:5000 -e MONGO_URL=mongodb://host.docker.internal:27017/ backend:latest
```

Access at: `http://localhost:5000/health`

## ☸️ Kubernetes Deployment

### Prerequisites

1. **Install kubectl**
   ```bash
   # On Windows (using Chocolatey)
   choco install kubernetes-cli

   # Or download from: https://kubernetes.io/docs/tasks/tools/
   ```

2. **Create a Kubernetes cluster** (using kind for local development)
   ```bash
   # Install kind
   choco install kind

   # Create a local cluster
   kind create cluster --name crud-app
   ```

3. **Set kubectl context**
   ```bash
   kubectl cluster-info --context kind-crud-app
   ```

### Step 1: Load Docker Images into Kind Cluster

```bash
# If you're using kind (local Kubernetes)

# Load frontend image
kind load docker-image frontend:latest --name crud-app

# Load backend image
kind load docker-image backend:latest --name crud-app
```

### Step 2: Deploy MongoDB

```bash
kubectl apply -f k8s/mongodb-deployment.yaml

# Wait for MongoDB to be ready
kubectl wait --for=condition=ready pod -l component=database --timeout=300s

# Verify MongoDB is running
kubectl get pods -l component=database
kubectl get svc mongodb-service
```

### Step 3: Deploy Backend

```bash
kubectl apply -f k8s/backend-deployment.yaml

# Wait for backend to be ready
kubectl wait --for=condition=ready pod -l component=backend --timeout=300s

# Verify backend is running
kubectl get pods -l component=backend
kubectl get svc backend-service
```

### Step 4: Deploy Frontend

```bash
kubectl apply -f k8s/frontend-deployment.yaml

# Wait for frontend to be ready
kubectl wait --for=condition=ready pod -l component=frontend --timeout=300s

# Verify frontend is running
kubectl get pods -l component=frontend
kubectl get svc frontend-service
```

## 📊 Verify Deployment

### Check All Resources

```bash
# Get all pods
kubectl get pods

# Get all services
kubectl get svc

# Get all deployments
kubectl get deployments

# Get detailed information about a specific resource
kubectl describe pod <pod-name>
kubectl describe svc <service-name>
```

### View Logs

```bash
# View logs from a specific pod
kubectl logs <pod-name>

# View logs from all backend pods
kubectl logs -l component=backend

# Stream logs in real-time
kubectl logs -f <pod-name>
```

### Access the Application

#### Using NodePort (Direct Access)

```bash
# Get the node IP and port
kubectl get svc frontend-service

# For kind cluster, use localhost
# Frontend will be at: http://localhost:30080
```

#### Using Port Forwarding

```bash
# Forward local port to service
kubectl port-forward svc/frontend-service 8080:80

# Access at: http://localhost:8080
```

## 🔄 Service Communication

The services communicate using Kubernetes DNS:

- **Frontend** → **Backend**: `http://backend-service:5000`
- **Backend** → **MongoDB**: `mongodb://mongodb-service:27017/`

These service names are resolved by Kubernetes' internal DNS to the correct pod IP addresses.

## 📝 API Endpoints

The backend provides the following REST API endpoints:

### Health Check
```
GET /health
Returns: { "status": "healthy" }
```

### Get All Users
```
GET /users
Returns: { "success": true, "users": [...] }
```

### Create User
```
POST /users
Body: { "name": "John Doe", "email": "john@example.com" }
Returns: { "success": true, "user": {...} }
```

### Update User
```
PUT /users/:id
Body: { "name": "Jane Doe", "email": "jane@example.com" }
Returns: { "success": true, "user": {...} }
```

### Delete User
```
DELETE /users/:id
Returns: { "success": true, "message": "User deleted successfully" }
```

## 🔧 Troubleshooting

### Pods not starting?

```bash
# Check pod status
kubectl describe pod <pod-name>

# Check logs
kubectl logs <pod-name>

# Check events
kubectl get events --sort-by='.lastTimestamp'
```

### Backend can't connect to MongoDB?

```bash
# Verify MongoDB service is running
kubectl get svc mongodb-service

# Test DNS resolution
kubectl run -it --rm debug --image=busybox --restart=Never -- \
  nslookup mongodb-service
```

### Frontend can't reach backend?

```bash
# Test backend connectivity from frontend pod
kubectl exec -it <frontend-pod> -- curl backend-service:5000/health

# Check backend service endpoints
kubectl get endpoints backend-service
```

## 🧹 Cleanup

```bash
# Delete all deployments
kubectl delete deployment frontend backend mongodb

# Delete all services
kubectl delete svc frontend-service backend-service mongodb-service

# Delete PersistentVolumeClaim
kubectl delete pvc mongodb-pvc

# Delete the entire cluster (kind)
kind delete cluster --name crud-app
```

## 🌐 Environment Variables

### Backend
- `PORT`: Service port (default: 5000)
- `MONGO_URL`: MongoDB connection URL (default: mongodb://mongodb-service:27017/)
- `MONGO_DB`: Database name (default: crud_db)

### Frontend
- `REACT_APP_BACKEND_URL`: Backend API URL (default: http://backend-service:5000)

## 📚 Technology Stack

- **Frontend**: React 18, Bootstrap 5, Axios
- **Backend**: Python 3.11, Flask, Flask-CORS, PyMongo
- **Database**: MongoDB 6.0
- **Container**: Docker
- **Orchestration**: Kubernetes
- **Server**: Gunicorn (production), Nginx (frontend)

## 💡 Key Features

✅ Complete CRUD operations (Create, Read, Update, Delete)
✅ RESTful API design
✅ MongoDB integration
✅ Responsive Bootstrap UI
✅ Kubernetes-ready deployment
✅ Docker containerization
✅ Service-to-service communication
✅ Health checks and probes
✅ Error handling
✅ Comprehensive logging

## 📖 Learning Resources

- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Docker Documentation](https://docs.docker.com/)

## 📄 License

This project is provided as-is for educational purposes.
