const Product = require("../Models/productModel");

// @route GET /stats
// @desc Get homepage statistics
const getHomepageStats = async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();
        const totalCategories = await Product.distinct('category').then(categories => categories.length);
        const totalStock = await Product.aggregate([
            { $group: { _id: null, total: { $sum: "$stock" } } }
        ]).then(result => result[0]?.total || 0);

        return res.json({
            totalProducts,
            totalCategories,
            totalStock
        });
    } catch (err) {
        console.error("Error fetching stats:", err);
        return res.status(500).json({ error: "Failed to fetch stats" });
    }
};

module.exports = {
    getHomepageStats
};
