const {DataTypes}=require("sequelize")
const sequelize =require ("../config/DataBase")

const car = sequelize.define('car', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
brand : { type :DataTypes.STRING },
price : { type :DataTypes.FLOAT },
stock : { type :DataTypes.INTEGER },
image : { type :DataTypes.STRING },
model : { type :DataTypes.STRING },
},
{tableName: 'cars'},
{
    timestamps: true, 
});

module.exports=car;