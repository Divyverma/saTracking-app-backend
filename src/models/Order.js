const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrderItem = sequelize.define(
  'OrderItem',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    order_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    item_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    unit_price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    tax_percent: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    line_total: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    tableName: 'order_items',
    timestamps: false,
    underscored: true,
  }
);

module.exports = OrderItem;
