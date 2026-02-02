const Order = require("../models/Order");
const OrderItem = require("../models/OrderItem");
const Payment = require("../models/Payment");
const Retailer = require("../models/Retailer");
const Item = require("../models/Item");
const AgentLocationLog = require("../models/AgentLocationLog");

function generateOrderNumber() {
  return "ORD" + Date.now();
}

exports.createOrder = async (req, res) => {
  const transaction = await Order.sequelize.transaction();

  try {
    const agentId = req.user.user_id;
    const { retailer_id, latitude, longitude, items, payment } = req.body;

    // 🔒 BASIC VALIDATION
    if (!retailer_id || !latitude || !longitude) {
      return res.status(400).json({
        message: "Retailer and GPS location are required",
      });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Order items are required",
      });
    }

    for (const i of items) {
      if (!i.item_id || !i.quantity) {
        return res.status(400).json({
          message: "Each item must have item_id and quantity",
        });
      }
    }
    //  Validate retailer
    const retailer = await Retailer.findOne({
      where: {
        retailer_id,
        created_by_agent_id: agentId,
      },
    });

    if (!retailer) {
      return res.status(404).json({
        message: "Retailer not found",
      });
    }

    let subtotal = 0;
    let tax = 0;

    //  Calculate totals
    for (const i of items) {
      const product = await Item.findByPk(i.item_id);

      if (!product) {
        return res.status(400).json({
          message: `Invalid item_id ${i.item_id}`,
        });
      }

      const lineAmount = i.quantity * product.unit_price;
      const taxAmount = (lineAmount * product.tax_percent) / 100;

      subtotal += lineAmount;
      tax += taxAmount;
    }

    const total = subtotal + tax;

    console.log("REQ BODY:", req.body);
    console.log("ITEMS:", req.body.items);

    //  Create order
    const order = await Order.create(
      {
        order_number: generateOrderNumber(),
        agent_id: agentId,
        retailer_id,
        order_latitude: latitude,
        order_longitude: longitude,
        subtotal_amount: subtotal,
        tax_amount: tax,
        total_amount: total,
        payment_status: payment ? "PARTIAL" : "NO_PAYMENT",
      },
      { transaction },
    );

    //  Create order items
    for (const i of items) {
      const product = await Item.findByPk(i.item_id);

      const lineTotal =
        i.quantity * product.unit_price +
        (i.quantity * product.unit_price * product.tax_percent) / 100;

      await OrderItem.create(
        {
          order_id: order.order_id,
          item_id: i.item_id,
          quantity: i.quantity,
          unit_price: product.unit_price,
          tax_percent: product.tax_percent,
          line_total: lineTotal,
        },
        { transaction },
      );
    }

    //  Payment (optional)
    if (payment) {
      await Payment.create(
        {
          order_id: order.order_id,
          amount_paid: payment.amount,
          payment_mode: payment.mode,
          reference_no: payment.reference || null,
        },
        { transaction },
      );
    }

    await transaction.commit();

    // Log location
    await AgentLocationLog.create({
      agent_id: agentId,
      latitude,
      longitude,
      source: "CREATE_ORDER",
    });

    return res.status(201).json({
      message: "Order created successfully",
      order_id: order.order_id,
    });
  } catch (err) {
    await transaction.rollback();
    console.error("Create order error:", err);
    return res.status(500).json({
      message: "Server error",
    });
  }
};
