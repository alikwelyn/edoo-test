const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Gerenciamento de Benefícios',
            version: '1.0.0',
            description: 'API REST para gerenciamento de benefícios com Node.js, Express e SQLite',
            contact: {
                name: 'API Support',
                email: 'support@benefits-api.com'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor de desenvolvimento'
            }
        ],
        components: {
            schemas: {
                Benefit: {
                    type: 'object',
                    required: ['name'],
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'ID único do benefício',
                            example: 1
                        },
                        name: {
                            type: 'string',
                            description: 'Nome do benefício',
                            minLength: 3,
                            maxLength: 100,
                            example: 'Plano de Saúde'
                        },
                        description: {
                            type: 'string',
                            description: 'Descrição do benefício',
                            maxLength: 255,
                            example: 'Cobertura médica completa para funcionários'
                        },
                        isActive: {
                            type: 'boolean',
                            description: 'Status de ativação do benefício',
                            default: true,
                            example: true
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Data de criação',
                            example: '2024-01-01T00:00:00.000Z'
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Data de atualização',
                            example: '2024-01-01T00:00:00.000Z'
                        }
                    }
                },
                CreateBenefit: {
                    type: 'object',
                    required: ['name'],
                    properties: {
                        name: {
                            type: 'string',
                            description: 'Nome do benefício',
                            minLength: 3,
                            maxLength: 100,
                            example: 'Plano de Saúde'
                        },
                        description: {
                            type: 'string',
                            description: 'Descrição do benefício',
                            maxLength: 255,
                            example: 'Cobertura médica completa'
                        }
                    }
                },
                Error: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: false
                        },
                        error: {
                            type: 'string',
                            example: 'Dados inválidos'
                        },
                        details: {
                            type: 'array',
                            items: {
                                type: 'string'
                            },
                            example: ['Nome do benefício é obrigatório']
                        }
                    }
                },
                Pagination: {
                    type: 'object',
                    properties: {
                        total: {
                            type: 'integer',
                            description: 'Total de registros',
                            example: 100
                        },
                        page: {
                            type: 'integer',
                            description: 'Página atual',
                            example: 1
                        },
                        limit: {
                            type: 'integer',
                            description: 'Itens por página',
                            example: 10
                        },
                        totalPages: {
                            type: 'integer',
                            description: 'Total de páginas',
                            example: 10
                        },
                        hasNextPage: {
                            type: 'boolean',
                            description: 'Tem próxima página',
                            example: true
                        },
                        hasPrevPage: {
                            type: 'boolean',
                            description: 'Tem página anterior',
                            example: false
                        }
                    }
                }
            },
            parameters: {
                PageParam: {
                    name: 'page',
                    in: 'query',
                    description: 'Número da página',
                    required: false,
                    schema: {
                        type: 'integer',
                        minimum: 1,
                        default: 1
                    }
                },
                LimitParam: {
                    name: 'limit',
                    in: 'query',
                    description: 'Itens por página (máximo: 100)',
                    required: false,
                    schema: {
                        type: 'integer',
                        minimum: 1,
                        maximum: 100,
                        default: 10
                    }
                },
                SortByParam: {
                    name: 'sortBy',
                    in: 'query',
                    description: 'Campo para ordenação',
                    required: false,
                    schema: {
                        type: 'string',
                        enum: ['name', 'description', 'isActive', 'createdAt', 'updatedAt'],
                        default: 'createdAt'
                    }
                },
                SortOrderParam: {
                    name: 'sortOrder',
                    in: 'query',
                    description: 'Ordem da classificação',
                    required: false,
                    schema: {
                        type: 'string',
                        enum: ['ASC', 'DESC'],
                        default: 'DESC'
                    }
                },
                ActiveOnlyParam: {
                    name: 'activeOnly',
                    in: 'query',
                    description: 'Filtrar apenas benefícios ativos',
                    required: false,
                    schema: {
                        type: 'boolean',
                        default: false
                    }
                },
                IdParam: {
                    name: 'id',
                    in: 'path',
                    description: 'ID do benefício',
                    required: true,
                    schema: {
                        type: 'integer',
                        minimum: 1
                    }
                }
            }
        }
    },
    apis: ['./src/routes/*.js', './src/index.js']
};

const specs = swaggerJSDoc(options);

module.exports = {
    specs,
    swaggerUi
};