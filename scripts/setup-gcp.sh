#!/bin/bash

echo "=== Setup da API de Benefícios no GCP ==="

if ! command -v gcloud &> /dev/null; then
    echo "gcloud não está instalado. Por favor, instale o Google Cloud SDK."
    exit 1
fi

if ! command -v kubectl &> /dev/null; then
    echo "kubectl não está instalado. Por favor, instale o kubectl."
    exit 1
fi

PROJECT_ID="your-project-id"
CLUSTER_NAME="benefits-api-cluster"
REGION="us-central1"
NAMESPACE="benefits-api"

echo "1. Configurando projeto GCP..."
gcloud config set project $PROJECT_ID

echo "2. Habilitando APIs necessárias..."
gcloud services enable \
    container.googleapis.com \
    cloudbuild.googleapis.com \
    containerregistry.googleapis.com \
    sourcerepo.googleapis.com

echo "3. Criando cluster GKE..."
gcloud container clusters create-auto $CLUSTER_NAME \
    --region $REGION \
    --project $PROJECT_ID

echo "4. Configurando kubectl..."
gcloud container clusters get-credentials $CLUSTER_NAME \
    --region $REGION \
    --project $PROJECT_ID

echo "5. Criando namespace..."
kubectl create namespace $NAMESPACE

echo "6. Configurando registry..."
gcloud auth configure-docker

echo "7. Deployando a aplicação..."
kubectl apply -f k8s/ -n $NAMESPACE

echo "8. Verificando deploy..."
kubectl get pods -n $NAMESPACE
kubectl get services -n $NAMESPACE

echo "=== Setup concluído! ==="
echo "A API estará disponível em alguns minutos."
echo "Use 'kubectl get pods -n $NAMESPACE' para verificar o status."