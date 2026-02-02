const {DataTypes} = require('sequelize')
const sequelize = require('../config/database')


const GeoFence = sequelize.define(
  'GeoFence',
  {
    geo_fence_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    geo_fence_code: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    polygon_area: {
      type: DataTypes.GEOMETRY('POLYGON'),
      allowNull: false,
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: 'geo_fences',
    timestamps: true,
    underscored: true,
  }
);

module.exports = GeoFence;