const { Sequelize } = require('sequelize');
require('dotenv').config();

const isTest = process.env.NODE_ENV === 'test';
const storage = isTest ? ':memory:' : (process.env.DB_STORAGE || ':memory:');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage
});

module.exports = sequelize;
