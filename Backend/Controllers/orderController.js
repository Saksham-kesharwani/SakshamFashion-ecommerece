const Order = require("../Models/orderModel");
const Cart = require("../Models/cartModel");

// Helper to format a single order for the frontend
const formatOrder = (order) => {
    return {
        _id: order._id,
        id: `#SF-${order._id.toString().slice(-5).toUpperCase()}`, // Generate readable ID like #SF-12A4B
        date: new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        total: order.totalAmount,
        status: order.status,
        items: order.items.map(item => ({
            title: item.title,
            quantity: item.quantity,
            price: item.price,
            size: item.size,
            image: item.image
        })),
        shippingAddress: order.shippingAddress,
        paymentMethod: order.paymentMethod
    };
};

// @desc Create a new order
const createOrder = async (req, res) => {
    try {
        const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "No items in order" });
        }

        const order = new Order({
            user: req.user.id,
            items,
            totalAmount,
            shippingAddress,
            paymentMethod: paymentMethod || 'COD'
        });

        const createdOrder = await order.save();

        // After successful order creation, clear the user's cart
        await Cart.findOneAndUpdate(
            { user: req.user.id },
            { $set: { items: [] } }
        );

        res.status(201).json(formatOrder(createdOrder));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating order" });
    }
};

// @desc Get logged in user's orders
const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
        
        const formattedOrders = orders.map(formatOrder);
        res.json(formattedOrders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching orders" });
    }
};

// @desc Get all orders (Admin)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).sort({ createdAt: -1 }).populate('user', 'name email');
        
        const formattedOrders = orders.map(order => ({
            ...formatOrder(order),
            customerName: order.user ? order.user.name : 'Unknown User',
            customerEmail: order.user ? order.user.email : 'N/A'
        }));
        res.json(formattedOrders);
    } catch (error) {
        console.error("Error fetching all orders:", error);
        res.status(500).json({ message: "Error fetching all orders" });
    }
};

// @desc Update order status (Admin)
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const orderId = req.params.id;

        const validStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            { status },
            { new: true }
        ).populate('user', 'name');

        if (!updatedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.json({
            ...formatOrder(updatedOrder),
            customerName: updatedOrder.user ? updatedOrder.user.name : 'Unknown User'
        });
    } catch (error) {
        console.error("Error updating order status:", error);
        res.status(500).json({ message: "Error updating order status" });
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getAllOrders,
    updateOrderStatus
};
