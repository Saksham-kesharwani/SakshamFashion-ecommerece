const Order = require("../Models/orderModel");

const getOrders = async (req, res) => {
    const filter = req.query.userId ? { user: req.query.userId } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
};

const getOrderById = async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) {
        return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
};

const createOrder = async (req, res) => {
    const order = new Order(req.body);
    const savedOrder = await order.save();
    res.json(savedOrder);
};

const updateOrder = async (req, res) => {
    const updatedOrder = await Order.findByIdAndUpdate(req.params.id, req.body, {
        new: true
    });
    if (!updatedOrder) {
        return res.status(404).json({ message: "Order not found" });
    }
    res.json(updatedOrder);
};

const deleteOrder = async (req, res) => {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
        return res.status(404).json({ message: "Order not found" });
    }
    res.json({ message: "Order deleted successfully" });
};

module.exports = {
    getOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder
};
