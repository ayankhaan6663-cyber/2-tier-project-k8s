# AyaanKhan Academy

Frontend (nginx + HTML) and backend (Node.js API) on a kind cluster.

## Needs
Docker (running), kind, kubectl. On Windows, use WSL2.

## Deploy
    ./deploy.sh
Then open http://localhost:8080

## See enquiries
    kubectl -n ayaankhanacademy exec deploy/backend -- cat /data/enquiries.json

## After changing code
Run ./deploy.sh, then:
    kubectl -n ayaankhanacademy rollout restart deploy/backend deploy/frontend

## Remove everything (also deletes saved enquiries)
    kind delete cluster --name ayaankhanacademy
