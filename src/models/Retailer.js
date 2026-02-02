const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Retailer = sequelize.define(
  "Retailer",
  {
    retailer_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    retailer_code: {
      type: DataTypes.STRING(6),
      unique: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contact_person: {
      type: DataTypes.STRING,
    },
    mobile: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
    },
    full_address: {
      type: DataTypes.TEXT,
    },
    latitude: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    longitude: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    geo_fence_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    created_by_agent_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    tableName: "retailers",
    timestamps: true,
    underscored: true,
  },
);

module.exports = Retailer;
