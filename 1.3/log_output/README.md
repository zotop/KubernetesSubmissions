# log_output

Generates one random string at startup, keeps it in memory, and prints it every 5 seconds with a timestamp.

Example:

2026-07-07T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43

2026-07-07T12:15:22.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43

## Run

```bash
npm start
```

## Deploy to k3d

```bash
docker build -t log-output:1.3 .
k3d image import log-output:1.3 -c k3s-default # replace with your k3d cluster name
kubectl apply -f ./manifests/deployment.yaml
kubectl logs deployment/log-output --follow
```

