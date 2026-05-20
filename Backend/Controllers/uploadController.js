const Product = require("../Models/productModel");
const { uploadToCloudinary } = require("../utils/cloudinaryHelper");

const uploadImage = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }

    const uploadResult = await uploadToCloudinary(req.file.path);
    res.json(uploadResult);
};

const updateProductImage = async (req, res) => {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }

    const uploadResult = await uploadToCloudinary(req.file.path);
    product.images = product.images || [];
    product.images.push(uploadResult.secure_url || uploadResult.url);
    await product.save();

    res.json(product);
};

module.exports = {
    uploadImage,
    updateProductImage
};
