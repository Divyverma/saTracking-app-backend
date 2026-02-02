const {DataTypes} = require('sequelize')
const sequelize = require('../config/database')

const AgentGeoFence = sequelize.define(
    'AgentGeoFence',
    {
        id:{
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        agent_id:{
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        geo_fence_id:{
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        assigned_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        active_flag: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
    },
    {
        tableName: 'agent_geo_fence',
        timestamps: false,
        underscored: true,
    }
)

module.exports = AgentGeoFence;