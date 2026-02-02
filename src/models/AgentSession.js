const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const AgentSession = sequelize.define("AgentSession", {
  session_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  agent_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  login_time: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  logout_time:{
    type: DataTypes.DATE,
  },
  login_latitude: {
    type: DataTypes.FLOAT,
  },
  login_longitude: {
    type: DataTypes.FLOAT,
  },
  logout_latitude: {
    type: DataTypes.FLOAT,
  },
  logout_longitude: {
    type: DataTypes.FLOAT,
  },
},{
    tableName: 'agent_sessions',
    timestamps: false,
    underscored: true,
});

module.exports = AgentSession