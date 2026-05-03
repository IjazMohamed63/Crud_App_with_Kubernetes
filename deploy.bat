@echo off
REM ============================================================================
REM Complete Kubernetes Deployment Script (Windows Batch)
REM ============================================================================
REM This script automates the entire deployment process to Kubernetes

setlocal enabledelayedexpansion

REM Configuration
set CLUSTER_NAME=crud-app
set NAMESPACE=default
set FRONTEND_IMAGE=frontend:latest
set BACKEND_IMAGE=backend:latest

echo.
echo ========== Full-Stack CRUD Application Deployment ==========
echo.

REM Step 1: Create Kind cluster
echo [INFO] Checking for existing Kind cluster...
kind get clusters | findstr /R "^%CLUSTER_NAME%$" >nul
if !errorlevel! equ 0 (
    echo [WARNING] Cluster %CLUSTER_NAME% already exists
) else (
    echo [INFO] Creating Kind cluster: %CLUSTER_NAME%
    kind create cluster --name %CLUSTER_NAME%
    echo [INFO] Cluster created successfully
)
echo.

REM Step 2: Build Docker images
echo [INFO] Building Docker images...
echo [INFO] Building frontend image...
cd frontend
docker build -t %FRONTEND_IMAGE% .
cd ..
echo [INFO] Frontend image built successfully
echo.

echo [INFO] Building backend image...
cd backend
docker build -t %BACKEND_IMAGE% .
cd ..
echo [INFO] Backend image built successfully
echo.

REM Step 3: Load images into kind cluster
echo [INFO] Loading images into Kind cluster...
kind load docker-image %FRONTEND_IMAGE% --name %CLUSTER_NAME%
echo [INFO] Frontend image loaded
kind load docker-image %BACKEND_IMAGE% --name %CLUSTER_NAME%
echo [INFO] Backend image loaded
echo.

REM Step 4: Deploy MongoDB
echo [INFO] Deploying MongoDB...
kubectl apply -f k8s/mongodb-deployment.yaml
echo [INFO] Waiting for MongoDB to be ready...
kubectl wait --for=condition=ready pod -l component=database --timeout=300s
echo [INFO] MongoDB deployed and ready
echo.

REM Step 5: Deploy Backend
echo [INFO] Deploying Backend...
kubectl apply -f k8s/backend-deployment.yaml
echo [INFO] Waiting for Backend to be ready...
kubectl wait --for=condition=ready pod -l component=backend --timeout=300s
echo [INFO] Backend deployed and ready
echo.

REM Step 6: Deploy Frontend
echo [INFO] Deploying Frontend...
kubectl apply -f k8s/frontend-deployment.yaml
echo [INFO] Waiting for Frontend to be ready...
kubectl wait --for=condition=ready pod -l component=frontend --timeout=300s
echo [INFO] Frontend deployed and ready
echo.

REM Step 7: Display deployment information
echo ========== Deployment Completed Successfully! ==========
echo.
echo === Kubernetes Resources ===
kubectl get pods
echo.
echo === Services ===
kubectl get svc
echo.
echo === Access Information ===
echo Frontend: http://localhost:30080
echo Backend API: http://localhost:5000
echo.
echo [SUCCESS] Application is ready to use!
echo.
