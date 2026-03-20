const Product = require("../Models/productModel");

// @desc Get all products
const getAllProducts = async (req, res) => {
    try {
        const { q, category } = req.query;
        let filter = {};

        if (q) {
            filter.title = { $regex: q, $options: 'i' };
        }

        if (category && category !== 'all') {
            filter.category = category;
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
        const product = new Product(req.body);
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
        const update = req.body;
        const options = { new: true, runValidators: true };
        const updatedProduct = await Product.findByIdAndUpdate(id, update, options);
        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(updatedProduct);
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc Delete a product
const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await Product.findByIdAndDelete(id);
        if (!result) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({
            message: "Product deleted successfully",
            product: result
        });
    } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc Get product search suggestions
const getProductSuggestions = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.json([]);

        // Search for titles matching the query (starting with or containing)
        const suggestions = await Product.find({
            title: { $regex: q, $options: 'i' }
        })
        .select('title category _id')
        .limit(8)
        .lean();

        res.json(suggestions);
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
