const Benefit = require('../models/Benefit');

class BenefitService {
    async create(benefitData) {
        try {
            const { name, description } = benefitData;

            if (!name || name.trim() === '') {
                throw new Error('Nome do benefício é obrigatório');
            }

            const benefit = await Benefit.create({
                name: name.trim(),
                description: description ? description.trim() : null
            });

            return benefit;
        } catch (error) {
            throw new Error(`Erro ao criar benefício: ${error.message}`);
        }
    }

    async getAll(options = {}) {
        try {
            const {
                activeOnly = false,
                page = 1,
                limit = 10,
                sortBy = 'createdAt',
                sortOrder = 'DESC'
            } = options;

            const offset = (page - 1) * limit;
            const whereClause = activeOnly ? { isActive: true } : {};

            const validLimit = Math.min(limit, 100);

            const validSortFields = ['name', 'description', 'isActive', 'createdAt', 'updatedAt'];
            const validSortOrder = ['ASC', 'DESC'];

            const orderField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
            const orderDirection = validSortOrder.includes(sortOrder.toUpperCase()) ? sortOrder.toUpperCase() : 'DESC';

            const { count, rows } = await Benefit.findAndCountAll({
                where: whereClause,
                order: [[orderField, orderDirection]],
                limit: validLimit,
                offset: offset
            });

            return {
                benefits: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: validLimit,
                    totalPages: Math.ceil(count / validLimit),
                    hasNextPage: page < Math.ceil(count / validLimit),
                    hasPrevPage: page > 1
                }
            };
        } catch (error) {
            throw new Error(`Erro ao buscar benefícios: ${error.message}`);
        }
    }

    async getById(id) {
        try {
            const benefit = await Benefit.findByPk(id);
            if (!benefit) {
                throw new Error('Benefício não encontrado');
            }
            return benefit;
        } catch (error) {
            throw new Error(`Erro ao buscar benefício: ${error.message}`);
        }
    }

    async activate(id) {
        try {
            const benefit = await this.getById(id);
            benefit.isActive = true;
            await benefit.save();
            return benefit;
        } catch (error) {
            throw new Error(`Erro ao ativar benefício: ${error.message}`);
        }
    }

    async deactivate(id) {
        try {
            const benefit = await this.getById(id);
            benefit.isActive = false;
            await benefit.save();
            return benefit;
        } catch (error) {
            throw new Error(`Erro ao desativar benefício: ${error.message}`);
        }
    }

    async delete(id) {
        try {
            const benefit = await this.getById(id);
            await benefit.destroy();
            return { message: 'Benefício excluído com sucesso' };
        } catch (error) {
            throw new Error(`Erro ao excluir benefício: ${error.message}`);
        }
    }
}

module.exports = new BenefitService();