# Setup Guide - First Time Setup

Follow this guide to set up your development environment for the first time.

## 🖥️ System Requirements

- **OS**: Windows, macOS, or Linux
- **Disk Space**: At least 20GB free space
- **RAM**: 8GB minimum (16GB recommended)
- **CPU**: Dual-core minimum (quad-core recommended)

## 📦 Install Required Tools

### 1. Docker Desktop

**Windows/macOS:**
1. Download from: https://www.docker.com/products/docker-desktop
2. Run the installer and follow instructions
3. Restart your computer
4. Verify installation:
   ```bash
   docker --version
   docker run hello-world
   ```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install docker.io docker-compose
sudo usermod -aG docker $USER
newgrp docker
```

### 2. Kubernetes CLI (kubectl)

**Windows (Chocolatey):**
```bash
choco install kubernetes-cli
kubectl version --client
```

**macOS (Homebrew):**
```bash
brew install kubectl
kubectl version --client
```

**Linux:**
```bash
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
```

### 3. Kind (Kubernetes in Docker)

**Windows:**
```bash
choco install kind
kind version
```

**macOS:**
```bash
brew install kind
kind version
```

**Linux:**
```bash
curl -Lo ./kind https://kind.sigs.k8s.io/dl/v0.20.0/kind-linux-amd64
chmod +x ./kind
sudo mv ./kind /usr/local/bin/kind
```

### 4. Git (Optional but Recommended)

**Windows:**
```bash
choco install git
git --version
```

**macOS:**
```bash
brew install git
git --version
```

## 📂 Clone or Download Project

### Option A: Clone from Git
```bash
git clone <repository-url>
cd fullstack-crud-app
```

### Option B: Manual Download
Download the project files and extract to a directory, then navigate to it:
```bash
cd fullstack-crud-app
```

## 🚀 First Deployment

### Option 1: Using Docker Compose (Simplest - Local Development)

```bash
# Navigate to project directory
cd fullstack-crud-app

# Start all services
docker-compose up -d

# Wait a few seconds for services to start
sleep 10

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

Access the application at: **http://localhost:3000**

To stop:
```bash
docker-compose down
```

### Option 2: Using Kubernetes (with Kind)

```bash
# Navigate to project directory
cd fullstack-crud-app

# Run deployment script
# On Windows:
.\deploy.bat

# On macOS/Linux:
chmod +x deploy.sh
./deploy.sh
```

Or manually follow these steps:

#### Step 1: Create Kind Cluster
```bash
kind create cluster --name crud-app
```

#### Step 2: Build Docker Images
```bash
# Build frontend
cd frontend
docker build -t frontend:latest .
cd ..

# Build backend
cd backend
docker build -t backend:latest .
cd ..
```

#### Step 3: Load Images into Kind
```bash
kind load docker-image frontend:latest --name crud-app
kind load docker-image backend:latest --name crud-app
```

#### Step 4: Deploy Services
```bash
# Deploy MongoDB
kubectl apply -f k8s/mongodb-deployment.yaml

# Deploy Backend
kubectl apply -f k8s/backend-deployment.yaml

# Deploy Frontend
kubectl apply -f k8s/frontend-deployment.yaml
```

#### Step 5: Wait for Services to be Ready
```bash
kubectl wait --for=condition=ready pod -l app=crud-app --timeout=300s
```

#### Step 6: Access the Application
```bash
# Get services
kubectl get svc

# Forward port to localhost
kubectl port-forward svc/frontend-service 8080:80

# Access at http://localhost:8080
```

## ✅ Verify Installation

### Docker Verification
```bash
docker ps
docker images
```

### Kubernetes Verification
```bash
kubectl get nodes
kubectl get pods
kubectl get svc
```

### Application Health Check
```bash
# Check if services are running
kubectl get pods -l app=crud-app

# Check if backend is responding
kubectl exec -it <backend-pod> -- curl localhost:5000/health

# Check logs
kubectl logs <pod-name>
```

## 🔧 Common Issues & Solutions

### Issue: Docker daemon not running
**Solution:**
- Start Docker Desktop application
- On Linux: `sudo systemctl start docker`

### Issue: Kind cluster not found
**Solution:**
```bash
kind create cluster --name crud-app
```

### Issue: Pods not starting
**Solution:**
```bash
# Check pod status
kubectl describe pod <pod-name>

# Check logs
kubectl logs <pod-name>

# Check events
kubectl get events --sort-by='.lastTimestamp'
```

### Issue: Cannot connect to MongoDB
**Solution:**
1. Verify MongoDB pod is running: `kubectl get pods -l component=database`
2. Check MongoDB logs: `kubectl logs -l component=database`
3. Test connectivity: `kubectl exec -it <backend-pod> -- nslookup mongodb-service`

### Issue: Frontend can't reach backend
**Solution:**
1. Verify backend service exists: `kubectl get svc backend-service`
2. Check backend health: `kubectl exec -it <backend-pod> -- curl localhost:5000/health`
3. Test from frontend pod: `kubectl exec -it <frontend-pod> -- curl backend-service:5000/health`

## 📚 Next Steps

1. **Read the main README.md** for more detailed information
2. **Check DEPLOYMENT_GUIDE.md** for advanced deployment options
3. **Review API_REFERENCE.md** for API documentation
4. **Explore the code** in frontend/ and backend/ directories

## 💡 Tips

- Use `kubectl get all` to see all resources at once
- Use `kubectl describe <resource>` for detailed information
- Use `kubectl logs -f <pod>` to stream logs in real-time
- Use `kubectl exec -it <pod> -- /bin/bash` to access pod shell
- Set up shell aliases for frequently used commands

## 🆘 Need Help?

1. Check the README.md for common questions
2. Review Kubernetes documentation: https://kubernetes.io/docs/
3. Check Docker documentation: https://docs.docker.com/
4. Review Flask documentation: https://flask.palletsprojects.com/
5. Check React documentation: https://react.dev/

## ✨ You're Ready!

Your development environment is now set up. You can start building and deploying!

Enjoy developing! 🚀

cd fullstack-crud-app
kubectl apply -f k8s/
kubectl get pods
kubectl port-forward service/frontend-service 9090:80
http://localhost:9090


