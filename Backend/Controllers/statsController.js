const Product = require("../Models/productModel");
const Customer = require("../Models/customerModel");
const Order = require("../Models/orderModel");

// @route GET /stats
// @desc Get comprehensive dashboard statistics
const getHomepageStats = async (req, res) => {
    try {
        // 1. Basic Counts
        const totalProducts = await Product.countDocuments();
        const totalCustomers = await Customer.countDocuments();
        const totalOrders = await Order.countDocuments();
        const pendingOrders = await Order.countDocuments({ status: 'Pending' });

        // 2. Revenue (Sum of totalAmount from non-cancelled orders)
        const revenueData = await Order.aggregate([
            { $match: { status: { $ne: 'Cancelled' } } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);
        const totalRevenue = revenueData[0]?.total || 0;

        // 3. Inventory Stats
        const totalStock = await Product.aggregate([
            { $group: { _id: null, total: { $sum: "$stock" } } }
        ]).then(result => result[0]?.total || 0);

        // 4. Recent Orders (Last 5)
        const recentOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name');

        // 5. Sales Trends (Last 14 Days)
        const fourteenDaysAgo = new Date();
        fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

        const salesTrends = await Order.aggregate([
            { $match: { createdAt: { $gte: fourteenDaysAgo }, status: { $ne: 'Cancelled' } } },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    revenue: { $sum: "$totalAmount" },
                    orders: { $sum: 1 }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        // 6. Demographics (By City from first address)
        const demographics = await Customer.aggregate([
            { $unwind: "$addresses" },
            {
                $group: {
                    _id: "$addresses.city",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        // 7. Top Products (Aggregate from Orders)
        const topProductsData = await Order.aggregate([
            { $unwind: "$items" },
            { $group: { 
                _id: "$items.product", 
                name: { $first: "$items.title" },
                sales: { $sum: "$items.quantity" },
                revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } }
            } },
            { $sort: { sales: -1 } },
            { $limit: 10 }
        ]);

        return res.json({
            totalProducts,
            totalCustomers,
            totalOrders,
            pendingOrders,
            totalRevenue,
            totalStock,
            recentOrders,
            salesTrends,
            demographics,
            topProducts: topProductsData
        });
    } catch (err) {
        console.error("Error fetching stats:", err);
        return res.status(500).json({ error: "Failed to fetch stats" });
    }
};

module.exports = {
    getHomepageStats
};
