#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
CLUSTER=ayaankhanacademy

kind get clusters | grep -qx "$CLUSTER" || kind create cluster --name "$CLUSTER" --config kind-config.yaml
docker build -t ayaankhanacademy-backend:v1 ./backend
docker build -t ayaankhanacademy-frontend:v1 ./frontend
kind load docker-image ayaankhanacademy-backend:v1 ayaankhanacademy-frontend:v1 --name "$CLUSTER"

kubectl config use-context "kind-$CLUSTER"
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/
kubectl -n ayaankhanacademy rollout status deploy/backend
kubectl -n ayaankhanacademy rollout status deploy/frontend
echo "Open http://localhost:8080"
