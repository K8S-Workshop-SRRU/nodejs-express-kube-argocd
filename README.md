# Node.js Application with Kubernetes and ArgoCD

This project is a Node.js application deployed using Kubernetes and managed with ArgoCD. Below are the steps to set up and deploy the application.

## Prerequisites

Ensure you have the following installed:

- Node.js (v16 or later)
- npm or yarn
- Docker
- Kubernetes cluster (e.g., Minikube, GKE, EKS, AKS)
- kubectl CLI
- ArgoCD CLI
- Git

## Installation

### 1. Clone the Repository
```bash
git clone https://github.com/your-org/my-api.git
cd my-api
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables
Create a `.env` file in the root directory and configure the following variables:
```env
NODE_ENV=production
PORT=3000
DB_HOST=postgres-service
DB_PORT=5432
DB_NAME=mydb
```

### 4. Build the Application
```bash
npm run build
```

## Running Locally

To run the application locally:
```bash
npm start
```

## Dockerization

### 1. Build Docker Image
```bash
docker build -t your-registry/my-api:latest .
```

### 2. Push Docker Image
```bash
docker push your-registry/my-api:latest
```

## Kubernetes Deployment

### 1. Apply Namespace
```bash
kubectl apply -f k8s/namespace.yaml
```

### 2. Apply ConfigMap and Secret
```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml
```

### 3. Deploy Application
```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

### 4. Set Up Ingress (Optional)
If using an ingress controller:
```bash
kubectl apply -f k8s/ingress.yaml
```

### 5. Verify Deployment
```bash
kubectl get pods -n my-api
kubectl get services -n my-api
```

## ArgoCD Setup

### 1. Create Project and Application
Apply the ArgoCD project and application manifests:
```bash
kubectl apply -f argocd/project.yaml
kubectl apply -f argocd/application.yaml
```

### 2. Access ArgoCD Dashboard
Log in to the ArgoCD dashboard and sync the application.

## Additional Notes

- Ensure your Kubernetes cluster has access to the Docker registry.
- Update the `repoURL` in `argocd/application.yaml` to point to your Git repository.
- Update the `image` in `k8s/deployment.yaml` to use your Docker image.

## License

This project is licensed under the MIT License.