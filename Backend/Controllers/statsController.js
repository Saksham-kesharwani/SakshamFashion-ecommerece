const Order = require("../Models/orderModel");

const getSalesStats = async (req, res) => {
    const pipeline = [
        { $match: { status: "completed" } },
        { $group: { _id: null, totalSales: { $sum: "$total" }, orderCount: { $sum: 1 } } },
        { $project: { _id: 0, totalSales: 1, orderCount: 1 } }
    ];
    const [result = { totalSales: 0, orderCount: 0 }] = await Order.aggregate(pipeline);
    res.json(result);
};

const getOrderCountByDay = async (req, res) => {
    const pipeline = [
        { $match: {} },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } }
    ];
    const data = await Order.aggregate(pipeline);
    res.json(data);
};

module.exports = {
    getSalesStats,
    getOrderCountByDay
};
