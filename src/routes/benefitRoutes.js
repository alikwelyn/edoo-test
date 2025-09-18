const express = require('express');
const router = express.Router();
const benefitController = require('../controllers/BenefitController');
const { validateBenefit } = require('../middleware/validation');

/**
 * @swagger
 * /benefits:
 *   post:
 *     summary: Criar um novo benefício
 *     tags: [Benefícios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateBenefit'
 *     responses:
 *       201:
 *         description: Benefício criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Benefit'
 *                 message:
 *                   type: string
 *                   example: Benefício criado com sucesso
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', validateBenefit, benefitController.create);

/**
 * @swagger
 * /benefits:
 *   get:
 *     summary: Listar benefícios com paginação
 *     tags: [Benefícios]
 *     parameters:
 *       - $ref: '#/components/parameters/ActiveOnlyParam'
 *       - $ref: '#/components/parameters/PageParam'
 *       - $ref: '#/components/parameters/LimitParam'
 *       - $ref: '#/components/parameters/SortByParam'
 *       - $ref: '#/components/parameters/SortOrderParam'
 *     responses:
 *       200:
 *         description: Lista de benefícios
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Benefit'
 *                 pagination:
 *                   $ref: '#/components/schemas/Pagination'
 */
router.get('/', benefitController.getAll);

/**
 * @swagger
 * /benefits/{id}:
 *   get:
 *     summary: Buscar benefício por ID
 *     tags: [Benefícios]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: Benefício encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Benefit'
 *       404:
 *         description: Benefício não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', benefitController.getById);

/**
 * @swagger
 * /benefits/{id}/activate:
 *   put:
 *     summary: Ativar um benefício
 *     tags: [Benefícios]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: Benefício ativado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Benefit'
 *                 message:
 *                   type: string
 *                   example: Benefício ativado com sucesso
 *       404:
 *         description: Benefício não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id/activate', benefitController.activate);

/**
 * @swagger
 * /benefits/{id}/deactivate:
 *   put:
 *     summary: Desativar um benefício
 *     tags: [Benefícios]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: Benefício desativado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Benefit'
 *                 message:
 *                   type: string
 *                   example: Benefício desativado com sucesso
 *       404:
 *         description: Benefício não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id/deactivate', benefitController.deactivate);

/**
 * @swagger
 * /benefits/{id}:
 *   delete:
 *     summary: Excluir um benefício
 *     tags: [Benefícios]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       204:
 *         description: Benefício excluído com sucesso (sem conteúdo)
 *       404:
 *         description: Benefício não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', benefitController.delete);

module.exports = router;
