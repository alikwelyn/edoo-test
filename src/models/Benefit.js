const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Benefit = sequelize.define('benefit', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notNull: {
                msg: 'Nome do benefício é obrigatório'
            },
            notEmpty: {
                msg: 'Nome do benefício não pode ser vazio'
            },
            len: {
                args: [3, 100],
                msg: 'Nome deve ter entre 3 e 100 caracteres'
            }
        }
    },
    description: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
            len: {
                args: [0, 255],
                msg: 'Descrição deve ter no máximo 255 caracteres'
            }
        }
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false
    }
}, {
    tableName: 'benefits',
    timestamps: true
});

module.exports = Benefit;