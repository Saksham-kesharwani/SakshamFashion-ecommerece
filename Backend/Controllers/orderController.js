const Order = require("../Models/orderModel");
const Cart = require("../Models/cartModel");
const { createNotification } = require("./notificationController");

// Helper to format a single order for the frontend
const formatOrder = (order) => {
    return {
        _id: order._id,
        id: `#SF-${order._id.toString().slice(-5).toUpperCase()}`, // Generate readable ID like #SF-12A4B
        date: new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        total: order.totalAmount,
        status: order.status,
        items: order.items.map(item => ({
            productId: item.product?._id || item.product,
            title: item.title || 'Product',
            quantity: item.quantity,
            price: item.price,
            originalPrice: item.originalPrice || item.price,
            size: item.size,
            image: item.image || ''
        })),
        shippingAddress: order.shippingAddress,
        paymentMethod: order.paymentMethod,
        statusUpdates: order.statusUpdates || []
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
            paymentMethod: paymentMethod || 'COD',
            statusUpdates: [{
                status: 'Ordered',
                message: 'Order has been placed successfully.',
                timestamp: new Date()
            }]
        });

        const createdOrder = await order.save();

        // Reduce stock for each item ordered
        const Product = require("../Models/productModel");
        await Promise.all(items.map(async (item) => {
            if (item.product) {
                // Decrement specific size stock AND global stock
                await Product.updateOne(
                    { _id: item.product, "sizeStock.size": item.size },
                    { $inc: { "sizeStock.$.stock": -item.quantity, stock: -item.quantity } }
                );
            }
        }));

        await Cart.findOneAndUpdate(
            { user: req.user.id },
            { $set: { items: [] } }
        );

        // Notify user about order placement
        await createNotification({
            userId: req.user.id,
            title: 'Order Placed Successfully',
            message: `Your order ${formatOrder(createdOrder).id} has been placed and is being processed.`,
            type: 'success',
            link: `/orders`
        });

        res.status(201).json(formatOrder(createdOrder));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating order" });
    }
};

// @desc Track order by ID and Email (Public)
const trackOrder = async (req, res) => {
    try {
        const { orderId, email } = req.query;

        if (!orderId || !email) {
            return res.status(400).json({ message: "Order ID and Email are required" });
        }

        const order = await Order.findById(orderId).populate('user', 'email');

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Verify email match
        if (order.user.email.toLowerCase() !== email.toLowerCase()) {
            return res.status(403).json({ message: "Invalid order details" });
        }

        res.json(formatOrder(order));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error tracking order" });
    }
};

// @desc Get order by ID (Private)
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findOne({ 
            _id: req.params.id, 
            user: req.user.id 
        });

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.json(formatOrder(order));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching order detail" });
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
        const oldOrder = await Order.findById(orderId);

        if (!oldOrder) {
            return res.status(404).json({ message: "Order not found" });
        }

        const validStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        // Handle Stock Restoration/Reduction on status change
        const Product = require("../Models/productModel");
        if (status === 'Cancelled' && oldOrder.status !== 'Cancelled') {
            // Restore stock
            await Promise.all(oldOrder.items.map(async (item) => {
                await Product.updateOne(
                    { _id: item.product, "sizeStock.size": item.size },
                    { $inc: { "sizeStock.$.stock": item.quantity, stock: item.quantity } }
                );
            }));
        } else if (status !== 'Cancelled' && oldOrder.status === 'Cancelled') {
            // Re-reduce stock if un-cancelled
            await Promise.all(oldOrder.items.map(async (item) => {
                await Product.updateOne(
                    { _id: item.product, "sizeStock.size": item.size },
                    { $inc: { "sizeStock.$.stock": -item.quantity, stock: -item.quantity } }
                );
            }));
        }

        const statusMessages = {
            'Processing': 'Your order is being processed and will be shipped soon.',
            'Shipped': 'Your order has been shipped! It will reach you shortly.',
            'Delivered': 'Your order has been delivered. Enjoy your purchase!',
            'Cancelled': 'Your order has been cancelled.'
        };

        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            { 
                status,
                $push: { 
                    statusUpdates: { 
                        status, 
                        message: statusMessages[status] || `Order status updated to ${status}`,
                        timestamp: new Date()
                    } 
                }
            },
            { new: true }
        ).populate('user', 'name');

        if (!updatedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }

        await createNotification({
            userId: updatedOrder.user._id,
            title: `Order ${status}`,
            message: statusMessages[status] || `Your order ${formatOrder(updatedOrder).id} status is now ${status}.`,
            type: status === 'Cancelled' ? 'error' : status === 'Delivered' ? 'success' : 'info',
            link: `/orders`
        });

        res.json({
            ...formatOrder(updatedOrder),
            customerName: updatedOrder.user ? updatedOrder.user.name : 'Unknown User'
        });
    } catch (error) {
        console.error("Error updating order status:", error);
        res.status(500).json({ message: "Error updating order status" });
    }
};

// @desc Add custom status update (Admin)
const addOrderStatusUpdate = async (req, res) => {
    try {
        const { status, message } = req.body;
        const orderId = req.params.id;

        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            { 
                $push: { 
                    statusUpdates: { 
                        status, 
                        message,
                        timestamp: new Date()
                    } 
                }
            },
            { new: true }
        ).populate('user', 'name');

        if (!updatedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.json(formatOrder(updatedOrder));
    } catch (error) {
        console.error("Error adding status update:", error);
        res.status(500).json({ message: "Error adding status update" });
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    trackOrder,
    getAllOrders,
    updateOrderStatus,
    addOrderStatusUpdate
};
