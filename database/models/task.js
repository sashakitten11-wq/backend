const { Sequelize, DataTypes } = require('sequelize')

const sequelize = require("../connection.js")

const Tasks = sequelize.define("Tasks", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    isCompleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false
    }


},
    { tableName: "Tasks" }
)

module.exports = Tasks;