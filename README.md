# API de Gerenciamento de Benefícios

## Visão Geral
API REST para gerenciamento de benefícios construída com Node.js, Express.js e SQLite, seguindo princípios de Clean Architecture e Clean Code.

## Endpoints

### Base URL
```
http://localhost:3000
```

### Recursos
- Recurso principal: `/benefits`
- Documentação Swagger: `/api-docs`
- Health check: `/ping`
- Métricas Prometheus: `/metrics`

### Collection Postman
- Para praticidade temos a collection das endpoints num arquivo do postman `postman_collection.json`

### Endpoints Disponíveis

#### 1. Criar Benefício
- **POST** `/benefits`
- **Descrição**: Cria um novo benefício
- **Body**:
  ```json
  {
    "name": "Plano de Saúde",
    "description": "Cobertura médica completa"
  }
  ```
- **Resposta de Sucesso** (201):
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "name": "Plano de Saúde",
      "description": "Cobertura médica completa",
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "message": "Benefício criado com sucesso"
  }
  ```

#### 2. Listar Benefícios
- **GET** `/benefits`
- **Descrição**: Lista benefícios com suporte a filtros, paginação e ordenação
- **Query Parameters**:
  - `activeOnly` (boolean, opcional, default: false)
  - `page` (integer, opcional, default: 1, mínimo: 1)
  - `limit` (integer, opcional, default: 10, máximo: 100)
  - `sortBy` (string, opcional, default: `createdAt`, enum: `name`, `description`, `isActive`, `createdAt`, `updatedAt`)
  - `sortOrder` (string, opcional, default: `DESC`, enum: `ASC`, `DESC`)
- **Resposta de Sucesso** (200):
  ```json
  {
    "success": true,
    "data": [
      {
        "id": 1,
        "name": "Plano de Saúde",
        "description": "Cobertura médica completa",
        "isActive": true,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "totalPages": 1,
      "hasNextPage": false,
      "hasPrevPage": false
    }
  }
  ```

#### 3. Buscar Benefício por ID
- **GET** `/benefits/{id}`
- **Descrição**: Busca um benefício específico
- **Resposta de Sucesso** (200):
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "name": "Plano de Saúde",
      "description": "Cobertura médica completa",
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```
- **Erros** (404):
  ```json
  { "success": false, "error": "Benefício não encontrado" }
  ```

#### 4. Ativar Benefício
- **PUT** `/benefits/{id}/activate`
- **Descrição**: Ativa um benefício
- **Resposta de Sucesso** (200):
  ```json
  {
    "success": true,
    "data": { "id": 1, "isActive": true, "name": "...", "description": "..." },
    "message": "Benefício ativado com sucesso"
  }
  ```

#### 5. Desativar Benefício
- **PUT** `/benefits/{id}/deactivate`
- **Descrição**: Desativa um benefício
- **Resposta de Sucesso** (200):
  ```json
  {
    "success": true,
    "data": { "id": 1, "isActive": false, "name": "...", "description": "..." },
    "message": "Benefício desativado com sucesso"
  }
  ```

#### 6. Excluir Benefício
- **DELETE** `/benefits/{id}`
- **Descrição**: Exclui um benefício permanentemente
- **Resposta de Sucesso** (204): Sem corpo

### Health Check
- **GET** `/ping`
- **Descrição**: Verifica se a API está online
- **Resposta de Sucesso** (200):
  ```json
  { "msg": "pong" }
  ```

### Métricas
- **GET** `/metrics`
- **Descrição**: Exibe métricas no formato Prometheus

### Documentação Swagger
- **GET** `/api-docs`
- Interface interativa com todos os endpoints e schemas

## Estrutura do Projeto

```
src/
├── config/
│   ├── db.js           # Configuração do banco de dados (SQLite)
│   └── swagger.js      # Configuração do Swagger (OpenAPI 3.0)
├── controllers/
│   └── BenefitController.js  # Controladores HTTP
├── middleware/
│   └── validation.js   # Validações (express-validator)
├── models/
│   └── Benefit.js      # Modelo de dados Sequelize
├── routes/
│   └── benefitRoutes.js # Definição das rotas /benefits
├── services/
│   └── BenefitService.js # Lógica de negócio
└── index.js            # App Express, métricas, healthcheck, erros
```

## Modelo de Dados

### Benefit
- `id` (Integer, Auto-incremento, Primary Key)
- `name` (String, Required) - Nome do benefício
- `description` (String, Optional) - Descrição do benefício
- `isActive` (Boolean, Default: true) - Status de ativação
- `createdAt` (DateTime) - Data de criação
- `updatedAt` (DateTime) - Data de atualização

## Testes

### Executar Testes
```bash
npm test
```

### Executar Testes em Modo Watch
```bash
npm run test:watch
```

## Como Executar

1. Instalar dependências:
```bash
npm install
```

2. Iniciar o servidor:
```bash
npm dev
```

3. A API estará disponível em `http://localhost:3000`

## Principais Características

- ✅ Clean Architecture com separação de camadas
- ✅ SQLite como banco de dados (in-memory por padrão; arquivo em Docker/Cloud Run)
- ✅ Testes automatizados com Jest e Supertest
- ✅ Tratamento de erros consistente
- ✅ Validação de dados
- ✅ Swagger UI com OpenAPI 3.0
- ✅ Métricas Prometheus
