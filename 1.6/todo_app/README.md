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

In this exercise, we expose the app using a Kubernetes `NodePort` service (`todo-app-svc`).

```bash
docker build -t todo-app:1.6 .
k3d image import todo-app:1.6 -c k3s-default # replace 'k3s-default' with your cluster name
kubectl apply -f ./manifests/deployment.yaml
kubectl apply -f ./manifests/service.yaml
```

## Test with NodePort

```bash
kubectl get svc todo-app-svc
```

Because the cluster was created with `--port 8082:30080@agent:0`, `http://localhost:8082/` is forwarded to NodePort `30080` inside the cluster.

Open:

`http://localhost:8082/`

You should see `Hello World`.

## Test with port-forward

```bash
kubectl get pods --selector app=todo-app
kubectl port-forward <pod name> 3001:3000
```

Then open `http://localhost:3001/` in your browser. You should see `Hello World`.
