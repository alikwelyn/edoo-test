const sequelize = require('../src/config/db');
const Benefit = require('../src/models/Benefit');

beforeEach(async () => {
  await Benefit.destroy({ where: {} });
});

afterAll(async () => {
  await sequelize.close();
});