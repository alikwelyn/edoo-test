const { body, validationResult } = require('express-validator');

const validateBenefit = [
    body('name')
        .notEmpty()
        .withMessage('Nome do benefício é obrigatório')
        .isLength({ min: 3, max: 100 })
        .withMessage('Nome deve ter entre 3 e 100 caracteres')
        .trim()
        .escape(),

    body('description')
        .optional()
        .isLength({ max: 255 })
        .withMessage('Descrição deve ter no máximo 255 caracteres')
        .trim()
        .escape(),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errorMessages = errors.array().map(error => error.msg);
            return res.status(400).json({
                success: false,
                error: 'Dados inválidos',
                details: errorMessages
            });
        }
        next();
    }
];

const validateId = [
    body('id')
        .isInt({ min: 1 })
        .withMessage('ID deve ser um número inteiro positivo'),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: 'ID inválido'
            });
        }
        next();
    }
];

module.exports = {
    validateBenefit,
    validateId
};