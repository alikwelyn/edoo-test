# GCP Cloud Run - Benefits API

Este guia explica como construir a imagem, enviar para o Google Container Registry (GCR) e fazer o deploy no Cloud Run.

## Pré-requisitos
- gcloud CLI instalado
- Projeto GCP com billing habilitado
- APIs habilitadas: Cloud Run, Cloud Build, Artifact/Container Registry
- Autenticação realizada: `gcloud auth login`

## Variáveis
- Substitua nas linhas seguintes:
  - PROJECT_ID: ID do seu projeto GCP
  - REGION: região do Cloud Run (ex: us-central1)

## Opção A: Usando Cloud Build (recomendado)

1) Selecionar projeto
```bash
gcloud config set project PROJECT_ID
```

2) Enviar build para o Cloud Build e gerar imagem no GCR
```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/benefits-api:latest .
```

3) Deploy no Cloud Run
```bash
gcloud run deploy benefits-api \
  --image gcr.io/PROJECT_ID/benefits-api:latest \
  --region REGION \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production,DB_STORAGE=/tmp/database.sqlite,PORT=3000
```

4) Obter URL do serviço
```bash
gcloud run services describe benefits-api --region REGION --format="value(status.url)"
```

## Opção B: Build local + push + deploy

1) Build local
```bash
docker build -t gcr.io/PROJECT_ID/benefits-api:latest .
```

2) Configurar push no GCR
```bash
gcloud auth configure-docker gcr.io
```

3) Enviar imagem
```bash
docker push gcr.io/PROJECT_ID/benefits-api:latest
```

4) Deploy no Cloud Run
```bash
gcloud run deploy benefits-api \
  --image gcr.io/PROJECT_ID/benefits-api:latest \
  --region REGION \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production,DB_STORAGE=/tmp/database.sqlite,PORT=3000
```

## Testes rápidos
- Health: `GET $URL/ping`
- Swagger: `GET $URL/api-docs`
- CRUD: `POST/GET/PUT/DELETE $URL/benefits`
- Métricas: `GET $URL/metrics`

## Observações
- O Cloud Run utiliza filesystem efêmero; por isso, `DB_STORAGE=/tmp/database.sqlite` é adequado para o desafio/demonstração. Para produção, considere Cloud SQL.
- A pipeline Azure DevOps (azure-pipelines.yml) contém um estágio extra de deploy para Cloud Run que pode ser adaptado ao seu projeto.
