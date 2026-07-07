# Todo App

A minimal Node.js HTTP web server that listens on a configurable port.

- Creates an HTTP server that accepts requests
- Outputs `Server started in port NNNN` on startup
- Supports custom port via `PORT` environment variable (defaults to 3000)

## How to run

### Locally
```bash
npm start
```

## Environment Variables

- `PORT` - Port number to listen on (default: 3000)

## Deploy to k3d

```bash
docker build -t todo-app:1.4 .
k3d image import todo-app:1.4 -c k3s-default # replace with your k3d cluster name
kubectl apply -f ./manifests/deployment.yaml
kubectl logs deployment/todo-app --follow
```