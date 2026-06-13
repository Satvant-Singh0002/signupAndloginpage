const {Sequelize,DataTypes}=require('sequelize');
const db=require('../utils/db.connection');

const signupTable=db.define('signupTable',{
    signup_id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        allowNull:false
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    },
    password:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
})
module.exports=signupTable;