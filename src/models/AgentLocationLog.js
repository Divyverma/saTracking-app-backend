const {DataTypes} = require('sequelize')
const sequelize = require('../config/database')


const AgentLocationLog = sequelize.define(
    'AgentLocationLog',
    {
        id:{
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        agent_id:{
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        latitude: {
            type: DataTypes.FLOAT,
            allowNull:false,
        },
        longitude:{ 
            type: DataTypes.FLOAT,
            allowNull: false,
        },
        source:{
            type: DataTypes.ENUM(
                'LOGIN',
                'LOGOUT',
                'CREATE_RETAILER',
                'CREATE_ORDER',
                'INSPECT'
            ),
            allowNull:false,
        },
        captured_at:{
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
    },
    {
        tableName: 'agent_location_logs',
        timestamps: false,
        underscored:true,
    }
)

module.exports = AgentLocationLog;