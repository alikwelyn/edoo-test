# Docker - Benefits API

Este guia explica como construir e executar a API usando Docker.

## Build da imagem

1) No diretório do projeto (onde está o Dockerfile):
```bash
docker build -t benefits-api:local .
```

## Executar o container

A imagem está configurada para iniciar diretamente com `node src/index.js`, então não depende de scripts npm.

### Execução simples (sem persistência de dados)
```bash
docker run --rm -p 3000:3000 --name benefits-api benefits-api:local
```
- A API ficará disponível em http://localhost:3000

### Execução com persistência (montando volume local)
1) Rodar com volume e variáveis:
```bash
docker run --rm -p 3000:3000 \
  -e NODE_ENV=production \
  -e DB_STORAGE=/app/data/database.sqlite \
  -v "${PWD}\data:/app/data" \
  --name benefits-api benefits-api:local
```

## Testes rápidos
- Health: `http://localhost:3000/ping`
- Swagger: `http://localhost:3000/api-docs`
- CRUD: `http://localhost:3000/benefits`
- Métricas: `http://localhost:3000/metrics`