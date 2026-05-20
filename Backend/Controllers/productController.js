const Product = require("../Models/productModel");

// @desc Get all products
const getAllProducts = async (req, res) => {
    const { q, tags } = req.query;
    let filter = {};

    if (q) {
        // Escape special regex characters to prevent ReDoS/Injection
        const sanitizedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        filter.$or = [
            { title: { $regex: sanitizedQ, $options: 'i' } },
            { tags: { $regex: sanitizedQ, $options: 'i' } }
        ];
    }

    if (tags) {
        const tagList = tags.split(',');
        filter.tags = { $in: tagList };
    }

    const products = await Product.find(filter).lean();
    return res.json(products);
};

// @desc Get a single product by ID
const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
};

// @desc Add a new product
const addNewProduct = async (req, res) => {
    const body = { ...req.body };
    const product = new Product(body);
    const savedProduct = await product.save();
    res.json(savedProduct);
};

// @desc Update an existing product
const updateProduct = async (req, res) => {
    const id = req.params.id;
    const updateData = { ...req.body };

    const product = await Product.findById(id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    const restricted = ['_id', '__v', 'stock'];
    Object.keys(updateData).forEach(key => {
        if (!restricted.includes(key)) {
            product[key] = updateData[key];
        }
    });

    if (updateData.sizeStock) {
        product.markModified('sizeStock');
    }

    const updatedProduct = await product.save();
    res.json(updatedProduct);
};

const { deleteFromCloudinary } = require("../utils/cloudinaryHelper");

// @desc Delete a product
const deleteProduct = async (req, res) => {
    const id = req.params.id;
    const product = await Product.findById(id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    if (product.images && product.images.length > 0) {
        await Promise.all(product.images.map(imgUrl => deleteFromCloudinary(imgUrl)));
    }

    await Product.findByIdAndDelete(id);
    res.json({
        message: "Product deleted successfully",
        product
    });
};

// @desc Get product search suggestions (Tags & Categories)
const getProductSuggestions = async (req, res) => {
    const { q } = req.query;
    if (!q) return res.json([]);

    const sanitizedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(sanitizedQ, 'i');

    const matchingTags = await Product.aggregate([
        { $unwind: "$tags" },
        { $match: { tags: regex } },
        { $group: { _id: "$tags" } },
        { $limit: 5 }
    ]);

    const suggestions = [
        ...matchingTags.map(t => t._id)
    ];

    const uniqueSuggestions = [...new Set(suggestions)];
    res.json(uniqueSuggestions);
};

module.exports = {
    getAllProducts,
    getProductById,
    addNewProduct,
    updateProduct,
    deleteProduct,
    getProductSuggestions
};
