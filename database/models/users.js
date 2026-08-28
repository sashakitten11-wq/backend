const { Sequelize, DataTypes, STRING } = require('sequelize')

const sequelize = require("../connection.js")

const Users = sequelize.define("Users", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
},
    { tableName: "Users" }
)

module.exports = Users