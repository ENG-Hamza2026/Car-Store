const { Sequelize } = require('sequelize');
require('dotenv').config();

// هنا بنربط الكود بالـ Workbench
const sequelize = new Sequelize('car_store', 'root', '1234', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

module.exports = sequelize;