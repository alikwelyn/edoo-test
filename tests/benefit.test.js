const request = require('supertest');
const app = require('../src/index');

describe('Benefit API', () => {
  describe('POST /benefits', () => {
    it('deve criar um novo benefício com sucesso', async () => {
      const benefitData = {
        name: 'Plano de Saúde',
        description: 'Cobertura médica completa'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(benefitData.name);
      expect(response.body.data.description).toBe(benefitData.description);
      expect(response.body.data.isActive).toBe(true);
      expect(response.body.data.id).toBeDefined();
    });

    it('deve retornar erro quando nome não é fornecido', async () => {
      const benefitData = {
        description: 'Descrição sem nome'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Dados inválidos');
      expect(response.body.details).toContain('Nome do benefício é obrigatório');
    });

    it('deve retornar erro quando nome tem menos de 3 caracteres', async () => {
      const benefitData = {
        name: 'AB',
        description: 'Nome muito curto'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Dados inválidos');
      expect(response.body.details).toContain('Nome deve ter entre 3 e 100 caracteres');
    });

    it('deve retornar erro quando nome tem mais de 100 caracteres', async () => {
      const longName = 'A'.repeat(101);
      const benefitData = {
        name: longName,
        description: 'Nome muito longo'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Dados inválidos');
      expect(response.body.details).toContain('Nome deve ter entre 3 e 100 caracteres');
    });

    it('deve retornar erro quando descrição tem mais de 255 caracteres', async () => {
      const longDescription = 'A'.repeat(256);
      const benefitData = {
        name: 'Benefício válido',
        description: longDescription
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Dados inválidos');
      expect(response.body.details).toContain('Descrição deve ter no máximo 255 caracteres');
    });

    it('deve criar benefício sem descrição', async () => {
      const benefitData = {
        name: 'Vale Transporte'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(benefitData.name);
      expect(response.body.data.description).toBeNull();
    });

    it('deve criar benefício com descrição de exatamente 255 caracteres', async () => {
      const validDescription = 'A'.repeat(255);
      const benefitData = {
        name: 'Benefício válido',
        description: validDescription
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.description).toBe(validDescription);
    });
  });

  describe('GET /benefits', () => {
    beforeEach(async () => {
      await request(app)
        .post('/benefits')
        .send({ name: 'Benefício A', description: 'Descrição A' });

      await request(app)
        .post('/benefits')
        .send({ name: 'Benefício B', description: 'Descrição B' });

      await request(app)
        .post('/benefits')
        .send({ name: 'Benefício C', description: 'Descrição C' });
    });

    it('deve listar todos os benefícios', async () => {
      const response = await request(app)
        .get('/benefits')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(3);
      expect(response.body.pagination.total).toBe(3);
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(10);
      expect(response.body.pagination.totalPages).toBe(1);
    });

    it('deve listar apenas benefícios ativos', async () => {
      const createResponse = await request(app)
        .get('/benefits')
        .expect(200);

      const benefitId = createResponse.body.data[0].id;

      await request(app)
        .put(`/benefits/${benefitId}/deactivate`)
        .expect(200);

      const response = await request(app)
        .get('/benefits?activeOnly=true')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(2);
      expect(response.body.data[0].isActive).toBe(true);
    });

    it('deve paginar resultados corretamente', async () => {
      const response = await request(app)
        .get('/benefits?page=1&limit=2')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(2);
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(2);
      expect(response.body.pagination.total).toBe(3);
      expect(response.body.pagination.totalPages).toBe(2);
      expect(response.body.pagination.hasNextPage).toBe(true);
      expect(response.body.pagination.hasPrevPage).toBe(false);
    });

    it('deve retornar página 2 com resultados corretos', async () => {
      const response = await request(app)
        .get('/benefits?page=2&limit=2')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(1);
      expect(response.body.pagination.page).toBe(2);
      expect(response.body.pagination.limit).toBe(2);
      expect(response.body.pagination.hasNextPage).toBe(false);
      expect(response.body.pagination.hasPrevPage).toBe(true);
    });

    it('deve ordenar por nome em ordem ascendente', async () => {
      const response = await request(app)
        .get('/benefits?sortBy=name&sortOrder=ASC')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(3);
      expect(response.body.data[0].name).toBe('Benefício A');
      expect(response.body.data[1].name).toBe('Benefício B');
      expect(response.body.data[2].name).toBe('Benefício C');
    });

    it('deve ordenar por nome em ordem descendente', async () => {
      const response = await request(app)
        .get('/benefits?sortBy=name&sortOrder=DESC')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(3);
      expect(response.body.data[0].name).toBe('Benefício C');
      expect(response.body.data[1].name).toBe('Benefício B');
      expect(response.body.data[2].name).toBe('Benefício A');
    });

    it('deve ordenar por data de criação', async () => {
      const response = await request(app)
        .get('/benefits?sortBy=createdAt&sortOrder=ASC')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(3);
      expect(response.body.data[0].name).toBe('Benefício A');
      expect(response.body.data[2].name).toBe('Benefício C');
    });

    it('deve respeitar limite máximo de 100 itens por página', async () => {
      const response = await request(app)
        .get('/benefits?limit=200')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.pagination.limit).toBe(100);
    });

    it('deve usar valores padrão para parâmetros inválidos', async () => {
      const response = await request(app)
        .get('/benefits?sortBy=invalidField&sortOrder=INVALID')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(10);
    });

    it('deve retornar array vazio quando não há benefícios', async () => {
      const listResponse = await request(app)
        .get('/benefits')
        .expect(200);

      const benefitIds = listResponse.body.data.map(benefit => benefit.id);

      for (const id of benefitIds) {
        await request(app)
          .delete(`/benefits/${id}`)
          .expect(204);
      }

      const response = await request(app)
        .get('/benefits')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBe(0);
      expect(response.body.pagination.total).toBe(0);
    });
  });

  describe('GET /benefits/:id', () => {
    let benefitId;

    beforeEach(async () => {
      const response = await request(app)
        .post('/benefits')
        .send({ name: 'Benefício Teste', description: 'Descrição Teste' });

      benefitId = response.body.data.id;
    });

    it('deve buscar benefício por ID', async () => {
      const response = await request(app)
        .get(`/benefits/${benefitId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(benefitId);
      expect(response.body.data.name).toBe('Benefício Teste');
    });

    it('deve retornar erro para ID inexistente', async () => {
      const response = await request(app)
        .get('/benefits/999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Benefício não encontrado');
    });
  });

  describe('PUT /benefits/:id/activate', () => {
    let benefitId;

    beforeEach(async () => {
      const response = await request(app)
        .post('/benefits')
        .send({ name: 'Benefício Teste', description: 'Descrição Teste' });

      benefitId = response.body.data.id;

      await request(app)
        .put(`/benefits/${benefitId}/deactivate`);
    });

    it('deve ativar um benefício', async () => {
      const response = await request(app)
        .put(`/benefits/${benefitId}/activate`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.isActive).toBe(true);
      expect(response.body.message).toBe('Benefício ativado com sucesso');
    });

    it('deve retornar erro para ID inexistente', async () => {
      const response = await request(app)
        .put('/benefits/999/activate')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Benefício não encontrado');
    });
  });

  describe('PUT /benefits/:id/deactivate', () => {
    let benefitId;

    beforeEach(async () => {
      const response = await request(app)
        .post('/benefits')
        .send({ name: 'Benefício Teste', description: 'Descrição Teste' });

      benefitId = response.body.data.id;
    });

    it('deve desativar um benefício', async () => {
      const response = await request(app)
        .put(`/benefits/${benefitId}/deactivate`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.isActive).toBe(false);
      expect(response.body.message).toBe('Benefício desativado com sucesso');
    });
  });

  describe('DELETE /benefits/:id', () => {
    let benefitId;

    beforeEach(async () => {
      const response = await request(app)
        .post('/benefits')
        .send({ name: 'Benefício Teste', description: 'Descrição Teste' });

      benefitId = response.body.data.id;
    });

    it('deve excluir um benefício', async () => {
      await request(app)
        .delete(`/benefits/${benefitId}`)
        .expect(204);

      await request(app)
        .get(`/benefits/${benefitId}`)
        .expect(404);
    });
  });

  describe('GET /ping', () => {
    it('deve retornar pong', async () => {
      const response = await request(app)
        .get('/ping')
        .expect(200);

      expect(response.body.msg).toBe('pong');
    });
  });

  describe('GET /metrics', () => {
    it('deve retornar métricas no formato Prometheus', async () => {
      const response = await request(app)
        .get('/metrics')
        .expect(200);

      expect(response.headers['content-type']).toContain('text/plain');
      expect(response.text).toContain('# HELP');
      expect(response.text).toContain('# TYPE');
      expect(response.text).toContain('http_request_duration_ms');
      expect(response.text).toContain('process_cpu_user_seconds_total');
      expect(response.text).toContain('nodejs_eventloop_lag_seconds');
    });

    it('deve coletar métricas após requisições HTTP', async () => {
      await request(app)
        .get('/benefits')
        .expect(200);

      await request(app)
        .post('/benefits')
        .send({ name: 'Teste Métricas', description: 'Descrição teste' })
        .expect(201);

      const response = await request(app)
        .get('/metrics')
        .expect(200);

      expect(response.text).toContain('http_request_duration_ms');
      expect(response.text).toContain('method="GET"');
      expect(response.text).toContain('method="POST"');
      expect(response.text).toContain('status_code="200"');
      expect(response.text).toContain('status_code="201"');
    });
  });

  describe('GET /api-docs', () => {
    it('deve retornar página de documentação Swagger', async () => {
      const response = await request(app)
        .get('/api-docs')
        .redirects(1)
        .expect(200);

      expect(response.headers['content-type']).toContain('text/html');
      expect(response.text).toContain('swagger');
      expect(response.text).toContain('Swagger UI');
    });
  });

  describe('Validações adicionais', () => {
    it('deve aceitar caracteres especiais no nome', async () => {
      const benefitData = {
        name: 'Plano de Saúde - Odonto +',
        description: 'Cobertura médica e odontológica'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(benefitData.name);
    });

    it('deve aceitar caracteres especiais na descrição', async () => {
      const benefitData = {
        name: 'Vale Refeição',
        description: 'Cartão para refeições em restaurantes e lanchonetes. Aceito em +50.000 estabelecimentos.'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.description).toBe(benefitData.description);
    });

    it('deve trimpar espaços em branco no nome', async () => {
      const benefitData = {
        name: '  Plano de Saúde  ',
        description: 'Descrição normal'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe('Plano de Saúde');
    });

    it('deve trimpar espaços em branco na descrição', async () => {
      const benefitData = {
        name: 'Benefício Teste',
        description: '  Descrição com espaços  '
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.description).toBe('Descrição com espaços');
    });

    it('deve rejeitar nome com apenas espaços', async () => {
      const benefitData = {
        name: '   ',
        description: 'Descrição normal'
      };

      const response = await request(app)
        .post('/benefits')
        .send(benefitData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Nome do benefício é obrigatório');
    });

    it('deve permitir múltiplas operações simultâneas', async () => {
      const promises = [
        request(app)
          .post('/benefits')
          .send({ name: 'Benefício 1', description: 'Descrição 1' })
          .expect(201),
        request(app)
          .post('/benefits')
          .send({ name: 'Benefício 2', description: 'Descrição 2' })
          .expect(201),
        request(app)
          .post('/benefits')
          .send({ name: 'Benefício 3', description: 'Descrição 3' })
          .expect(201)
      ];

      const responses = await Promise.all(promises);

      expect(responses.length).toBe(3);
      responses.forEach(response => {
        expect(response.body.success).toBe(true);
        expect(response.body.data.id).toBeDefined();
      });

      const listResponse = await request(app)
        .get('/benefits')
        .expect(200);

      expect(listResponse.body.data.length).toBeGreaterThanOrEqual(3);
    });
  });
});
