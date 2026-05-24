const {DataTypes}=require("sequelize")
const sequelize =require ("../config/DataBase")
const admin = sequelize.define('Admin',{
   id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name : {type : DataTypes.STRING },
    email : {type : DataTypes.STRING },
    phone : {type : DataTypes.INTEGER },
    image : {type : DataTypes.STRING },
    adress : {type : DataTypes.STRING },
    password : {type : DataTypes.STRING }
})

module.exports = admin;