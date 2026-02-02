const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Payment = sequelize.define(
  'Payment',
  {
    payment_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    order_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    amount_paid: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    payment_mode: {
      type: DataTypes.ENUM('CASH', 'UPI', 'CARD', 'BANK_TRANSFER'),
      allowNull: false,
    },
    payment_date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    reference_no: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: 'payments',
    timestamps: false,
    underscored: true,
  }
);

module.exports = Payment;
