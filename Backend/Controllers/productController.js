const Product = require("../Models/productModel");

// @desc Get all products
const getAllProducts = async (req, res) => {
    try {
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
    } catch (err) {
        console.error("Error fetching data on /:", err);
        return res.status(500).json({ error: "Failed to fetch data" });
    }
};

// @desc Get a single product by ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
    } catch (error) {
        console.error("Error fetching product by ID:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc Add a new product
const addNewProduct = async (req, res) => {
    try {
        const body = { ...req.body };
        const product = new Product(body);
        const savedProduct = await product.save();
        res.json(savedProduct);
    } catch (error) {
        console.error("Error adding product:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc Update an existing product
const updateProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const updateData = { ...req.body };

        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Filter out restricted fields to prevent re-assignment errors
        const restricted = ['_id', '__v', 'stock'];
        Object.keys(updateData).forEach(key => {
            if (!restricted.includes(key)) {
                product[key] = updateData[key];
            }
        });

        // Explicitly mark sizeStock as modified if it exists to ensure hooks/save works correctly
        if (updateData.sizeStock) {
            product.markModified('sizeStock');
        }

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({ message: "Server error" });
    }
};

const { deleteFromCloudinary } = require("../utils/cloudinaryHelper");

// @desc Delete a product
const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Delete all associated images from Cloudinary
        if (product.images && product.images.length > 0) {
            await Promise.all(product.images.map(imgUrl => deleteFromCloudinary(imgUrl)));
        }

        await Product.findByIdAndDelete(id);
        res.json({
            message: "Product deleted successfully",
            product
        });
    } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc Get product search suggestions (Tags & Categories)
const getProductSuggestions = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.json([]);

        // Escape regex special characters
        const sanitizedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(sanitizedQ, 'i');

        // Aggregate unique tags that match the query
        const matchingTags = await Product.aggregate([
            { $unwind: "$tags" },
            { $match: { tags: regex } },
            { $group: { _id: "$tags" } },
            { $limit: 5 }
        ]);



        // Combine and format as simple strings
        const suggestions = [
            ...matchingTags.map(t => t._id)
        ];

        // Ensure uniqueness if a tag matches a suggestion
        const uniqueSuggestions = [...new Set(suggestions)];

        res.json(uniqueSuggestions);
    } catch (error) {
        console.error("Error fetching suggestions:", error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    addNewProduct,
    updateProduct,
    deleteProduct,
    getProductSuggestions
};
