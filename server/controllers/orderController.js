import Order from '../models/Order.js';
import { getDBStatus } from '../config/db.js';

// In-memory orders store fallback
const inMemoryOrders = [];

export const createOrder = async (req, res) => {
  try {
    const { items, customer, pricing, paymentMethod } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ success: false, message: 'Order must contain at least one product' });
    }

    if (!customer || !customer.fullName || !customer.email || !customer.address) {
      return res.status(400).json({ success: false, message: 'Missing customer delivery information' });
    }

    const orderNumber = `NRY-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const orderPayload = {
      orderNumber,
      items,
      customer,
      pricing: pricing || {
        subtotal: items.reduce((acc, it) => acc + (it.price * (it.quantity || 1)), 0),
        discount: 0,
        shipping: 0,
        total: items.reduce((acc, it) => acc + (it.price * (it.quantity || 1)), 0),
      },
      paymentMethod: paymentMethod || 'UPI',
      status: 'Confirmed',
      createdAt: new Date(),
    };

    if (getDBStatus()) {
      const createdOrder = await Order.create(orderPayload);
      return res.status(201).json({
        success: true,
        message: 'Order created successfully in database',
        data: createdOrder,
        source: 'database',
      });
    }

    // In-memory fallback
    const mockOrder = { ...orderPayload, _id: `ord_${Date.now()}` };
    inMemoryOrders.unshift(mockOrder);

    return res.status(201).json({
      success: true,
      message: 'Order confirmed successfully (In-memory mock system)',
      data: mockOrder,
      source: 'in-memory-fallback',
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ success: false, message: 'Failed to process order', error: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    if (getDBStatus()) {
      const order = await Order.findOne({ $or: [{ _id: id }, { orderNumber: id }] });
      if (order) {
        return res.json({ success: true, data: order, source: 'database' });
      }
    }

    const found = inMemoryOrders.find((o) => o._id === id || o.orderNumber === id);
    if (!found) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, data: found, source: 'in-memory-fallback' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error retrieving order', error: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    if (getDBStatus()) {
      const orders = await Order.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: orders.length, data: orders, source: 'database' });
    }

    res.json({
      success: true,
      count: inMemoryOrders.length,
      data: inMemoryOrders,
      source: 'in-memory-fallback',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to list orders', error: error.message });
  }
};
