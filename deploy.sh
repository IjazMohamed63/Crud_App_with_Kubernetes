#!/bin/bash

# ============================================================================
# Complete Kubernetes Deployment Script
# ============================================================================
# This script automates the entire deployment process to Kubernetes

set -e

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
CLUSTER_NAME="crud-app"
NAMESPACE="default"
FRONTEND_IMAGE="frontend:latest"
BACKEND_IMAGE="backend:latest"

# Function to print colored messages
print_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# ============================================================================
# Step 1: Create kind cluster (if not exists)
# ============================================================================
step_create_cluster() {
    print_info "Creating Kind cluster: $CLUSTER_NAME"
    
    if kind get clusters | grep -q "^${CLUSTER_NAME}$"; then
        print_warning "Cluster $CLUSTER_NAME already exists"
    else
        kind create cluster --name $CLUSTER_NAME
        print_info "✓ Cluster created successfully"
    fi
}

# ============================================================================
# Step 2: Build Docker images
# ============================================================================
step_build_images() {
    print_info "Building Docker images..."
    
    # Build frontend
    print_info "Building frontend image..."
    cd frontend
    docker build -t $FRONTEND_IMAGE .
    cd ..
    print_info "✓ Frontend image built"
    
    # Build backend
    print_info "Building backend image..."
    cd backend
    docker build -t $BACKEND_IMAGE .
    cd ..
    print_info "✓ Backend image built"
}

# ============================================================================
# Step 3: Load images into kind cluster
# ============================================================================
step_load_images() {
    print_info "Loading images into Kind cluster..."
    
    kind load docker-image $FRONTEND_IMAGE --name $CLUSTER_NAME
    print_info "✓ Frontend image loaded"
    
    kind load docker-image $BACKEND_IMAGE --name $CLUSTER_NAME
    print_info "✓ Backend image loaded"
}

# ============================================================================
# Step 4: Deploy MongoDB
# ============================================================================
step_deploy_mongodb() {
    print_info "Deploying MongoDB..."
    
    kubectl apply -f k8s/mongodb-deployment.yaml
    
    # Wait for MongoDB to be ready
    print_info "Waiting for MongoDB to be ready..."
    kubectl wait --for=condition=ready pod -l component=database --timeout=300s
    print_info "✓ MongoDB deployed and ready"
}

# ============================================================================
# Step 5: Deploy Backend
# ============================================================================
step_deploy_backend() {
    print_info "Deploying Backend..."
    
    kubectl apply -f k8s/backend-deployment.yaml
    
    # Wait for Backend to be ready
    print_info "Waiting for Backend to be ready..."
    kubectl wait --for=condition=ready pod -l component=backend --timeout=300s
    print_info "✓ Backend deployed and ready"
}

# ============================================================================
# Step 6: Deploy Frontend
# ============================================================================
step_deploy_frontend() {
    print_info "Deploying Frontend..."
    
    kubectl apply -f k8s/frontend-deployment.yaml
    
    # Wait for Frontend to be ready
    print_info "Waiting for Frontend to be ready..."
    kubectl wait --for=condition=ready pod -l component=frontend --timeout=300s
    print_info "✓ Frontend deployed and ready"
}

# ============================================================================
# Step 7: Display deployment information
# ============================================================================
step_display_info() {
    print_info "Deployment completed successfully!"
    echo ""
    echo -e "${YELLOW}=== Kubernetes Resources ===${NC}"
    kubectl get pods
    echo ""
    echo -e "${YELLOW}=== Services ===${NC}"
    kubectl get svc
    echo ""
    echo -e "${YELLOW}=== Access Information ===${NC}"
    FRONTEND_PORT=$(kubectl get svc frontend-service -o jsonpath='{.spec.ports[0].nodePort}')
    echo "Frontend URL: http://localhost:${FRONTEND_PORT}"
    echo "Backend API: http://localhost:5000"
    echo ""
    echo -e "${GREEN}✓ Application is ready to use!${NC}"
}

# ============================================================================
# Main execution
# ============================================================================
main() {
    echo -e "${YELLOW}=== Full-Stack CRUD Application Deployment ===${NC}"
    echo ""
    
    read -p "Do you want to create a new Kind cluster? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        step_create_cluster
    fi
    
    print_info "Starting deployment process..."
    step_build_images
    step_load_images
    step_deploy_mongodb
    step_deploy_backend
    step_deploy_frontend
    step_display_info
}

# Run main function
main
