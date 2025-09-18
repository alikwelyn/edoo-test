const benefitService = require('../services/BenefitService');

class BenefitController {
    async create(req, res) {
        try {
            const benefit = await benefitService.create(req.body);
            return res.status(201).json({
                success: true,
                data: benefit,
                message: 'Benefício criado com sucesso'
            });
        } catch (error) {
            const errorMessage = error.message.replace('Erro ao criar benefício: ', '');
            return res.status(400).json({
                success: false,
                error: errorMessage
            });
        }
    }

    async getAll(req, res) {
        try {
            const {
                activeOnly,
                page = 1,
                limit = 10,
                sortBy = 'createdAt',
                sortOrder = 'DESC'
            } = req.query;

            const result = await benefitService.getAll({
                activeOnly: activeOnly === 'true',
                page: parseInt(page),
                limit: parseInt(limit),
                sortBy,
                sortOrder
            });

            return res.status(200).json({
                success: true,
                data: result.benefits,
                pagination: result.pagination
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const { id } = req.params;
            const benefit = await benefitService.getById(parseInt(id));

            return res.status(200).json({
                success: true,
                data: benefit
            });
        } catch (error) {
            const errorMessage = error.message.replace('Erro ao buscar benefício: ', '');
            const statusCode = errorMessage.includes('não encontrado') ? 404 : 500;
            return res.status(statusCode).json({
                success: false,
                error: errorMessage
            });
        }
    }

    async activate(req, res) {
        try {
            const { id } = req.params;
            const benefit = await benefitService.activate(parseInt(id));

            return res.status(200).json({
                success: true,
                data: benefit,
                message: 'Benefício ativado com sucesso'
            });
        } catch (error) {
            let errorMessage = error.message;
            if (errorMessage.includes('Erro ao ativar benefício: ')) {
                errorMessage = errorMessage.replace('Erro ao ativar benefício: ', '');
            }
            if (errorMessage.includes('Erro ao buscar benefício: ')) {
                errorMessage = errorMessage.replace('Erro ao buscar benefício: ', '');
            }
            const statusCode = errorMessage.includes('não encontrado') ? 404 : 500;
            return res.status(statusCode).json({
                success: false,
                error: errorMessage
            });
        }
    }

    async deactivate(req, res) {
        try {
            const { id } = req.params;
            const benefit = await benefitService.deactivate(parseInt(id));

            return res.status(200).json({
                success: true,
                data: benefit,
                message: 'Benefício desativado com sucesso'
            });
        } catch (error) {
            const errorMessage = error.message.replace('Erro ao desativar benefício: ', '');
            const statusCode = errorMessage.includes('não encontrado') ? 404 : 500;
            return res.status(statusCode).json({
                success: false,
                error: errorMessage
            });
        }
    }

async delete(req, res) {
        try {
            const { id } = req.params;
            await benefitService.delete(parseInt(id));
            return res.status(204).send();
        } catch (error) {
            const errorMessage = error.message.replace('Erro ao excluir benefício: ', '');
            const statusCode = errorMessage.includes('não encontrado') ? 404 : 500;
            return res.status(statusCode).json({
                success: false,
                error: errorMessage
            });
        }
    }
}

module.exports = new BenefitController();