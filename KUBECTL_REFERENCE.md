# Quick Reference - kubectl Commands

A quick reference for commonly used kubectl commands for this project.

## 🔍 Viewing Resources

```bash
# Get all resources
kubectl get all

# Get pods
kubectl get pods
kubectl get pods -l component=frontend      # By label
kubectl get pods -A                         # All namespaces
kubectl get pods -w                         # Watch for changes

# Get services
kubectl get svc
kubectl get services

# Get deployments
kubectl get deployments
kubectl get deploy

# Get detailed information
kubectl describe pod <pod-name>
kubectl describe svc <service-name>
kubectl describe deployment <deployment-name>
```

## 📊 Logs & Debugging

```bash
# View logs
kubectl logs <pod-name>
kubectl logs -f <pod-name>                  # Stream logs
kubectl logs <pod-name> --previous          # Previous container logs
kubectl logs -l component=backend           # Logs from multiple pods

# Execute commands in pod
kubectl exec -it <pod-name> -- /bin/bash   # Open shell
kubectl exec <pod-name> -- curl localhost:5000/health

# Port forwarding
kubectl port-forward svc/frontend-service 8080:80
kubectl port-forward pod/<pod-name> 5000:5000
```

## 🚀 Deployment Management

```bash
# Deploy resources
kubectl apply -f k8s/mongodb-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/                       # All files in directory

# Delete resources
kubectl delete pod <pod-name>
kubectl delete svc <service-name>
kubectl delete deployment <deployment-name>
kubectl delete -f k8s/mongodb-deployment.yaml

# Update/Rollout management
kubectl rollout status deployment/frontend
kubectl rollout restart deployment/backend  # Restart deployment
kubectl rollout undo deployment/frontend    # Rollback deployment
```

## ✅ Health Checks

```bash
# Check pod readiness
kubectl get pods -l component=backend

# Check service endpoints
kubectl get endpoints backend-service

# Check resource status
kubectl top nodes
kubectl top pods

# Wait for deployment
kubectl wait --for=condition=ready pod -l component=frontend --timeout=300s
kubectl wait --for=condition=available deployment/backend --timeout=300s
```

## 🔗 Service Discovery

```bash
# Get service details
kubectl get svc backend-service -o wide
kubectl get svc backend-service -o yaml

# Test DNS resolution
kubectl run -it --rm debug --image=busybox --restart=Never -- \
  nslookup mongodb-service

# Test connectivity
kubectl run -it --rm debug --image=curlimages/curl --restart=Never -- \
  curl http://backend-service:5000/health
```

## 📈 Scaling & Resource Management

```bash
# Scale deployment
kubectl scale deployment/frontend --replicas=3
kubectl scale deployment/backend --replicas=2

# Set resource limits
kubectl set resources deployment/backend \
  --limits=cpu=500m,memory=512Mi \
  --requests=cpu=100m,memory=256Mi

# Get resource usage
kubectl top nodes
kubectl top pods
```

## 🔐 Configuration & Secrets

```bash
# Create secret
kubectl create secret generic mongodb-secret --from-literal=password=mypassword

# View secrets
kubectl get secrets
kubectl describe secret mongodb-secret

# Create configmap
kubectl create configmap app-config --from-file=config.txt

# View configmaps
kubectl get configmaps
```

## 📋 Batch Operations

```bash
# Get all resources for a component
kubectl get all -l component=backend
kubectl get all -l app=crud-app

# Delete all resources for a component
kubectl delete all -l component=database
kubectl delete all -l app=crud-app

# List resources in YAML format
kubectl get pods -o yaml
kubectl get svc -o json
```

## 🧹 Cleanup

```bash
# Delete all deployments
kubectl delete deployments --all

# Delete all services
kubectl delete svc --all

# Delete all pods
kubectl delete pods --all

# Delete PVC
kubectl delete pvc mongodb-pvc

# Delete everything
kubectl delete all --all
```

## 🎯 Useful Aliases

Add these to your shell profile (~/.bashrc, ~/.zshrc, or $PROFILE on PowerShell):

```bash
alias k='kubectl'
alias kgp='kubectl get pods'
alias kgs='kubectl get svc'
alias kgd='kubectl get deployments'
alias kdesc='kubectl describe'
alias klog='kubectl logs'
alias kexec='kubectl exec -it'
alias kpf='kubectl port-forward'
alias kaf='kubectl apply -f'
alias kdel='kubectl delete'
alias kgall='kubectl get all'
```

Usage:
```bash
k get pods
kgp -l component=backend
klog <pod-name>
kexec <pod-name> -- /bin/bash
```

## 📚 Full Documentation

For complete documentation, visit:
- https://kubernetes.io/docs/reference/kubectl/
- https://kubernetes.io/docs/concepts/

## 💡 Tips

- Use `-A` flag to see resources across all namespaces
- Use `-o yaml` or `-o json` for detailed output
- Use `-l` flag for label-based filtering
- Use `-w` flag to watch for changes in real-time
- Use `--dry-run=client` to preview changes without applying
