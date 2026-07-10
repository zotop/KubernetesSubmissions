# Todo App

A minimal Express.js web server that listens on a configurable port.

- Creates an HTTP server with Express that accepts requests
- Responds to GET requests to `/` with a simple HTML page
- Outputs `Server started in port NNNN` on startup
- Supports custom port via `PORT` environment variable (defaults to 3000)

## How to run

### Locally
```bash
npm install
npm start
```

## Environment Variables

- `PORT` - Port number to listen on (default: 3000)

## Deploy to k3d

```bash
docker build -t todo-app:1.5 .
k3d image import todo-app:1.5 -c k3s-default # replace 'k3s-default' with your cluster name
kubectl apply -f ./manifests/deployment.yaml
```

## Test with port-forward

```bash
kubectl get pods --selector app=todo-app
kubectl port-forward <pod name> 3001:3000
```

Then open `http://localhost:3001/` in your browser. You should see `Hello World`.
