const {DataTypes}=require("sequelize")
const sequelize =require ("../config/DataBase")

const user = sequelize.define('User',{
   id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name : {type : DataTypes.STRING },
    email : {type : DataTypes.STRING },
    phone : {type : DataTypes.INTEGER },
    adress : {type : DataTypes.STRING },
    password : {type : DataTypes.STRING }
})

module.exports = user;