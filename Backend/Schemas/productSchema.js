const mongoose = require("mongoose");
const { Schema } = mongoose;

const productSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    discountedPrice: {
        type: Number,
        required: true,
        min: 0
    },
    originalPrice: {
        type: Number,
        required: true,
        min: 0
    },
    discountPercent: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },

    material: {
        type: String,
        required: true
    },
    sizes: [{
        type: String,
        required: true
    }],
    colours: [{
        type: String,
        required: true
    }],
    images: [{
        type: String,
        required: true
    }],

    sizeStock: [{
        size: { type: String, required: true },
        stock: { type: Number, required: true, default: 0, min: 0 }
    }],
    stock: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    tags: [{
        type: String,
        trim: true
    }],
    createdAt: {
        type: Date,
        default: Date.now()
    }
});

// Sync global stock with sum of sizeStock
productSchema.pre('save', async function () {
    if (this.sizeStock && this.sizeStock.length > 0) {
        this.stock = this.sizeStock.reduce((acc, curr) => acc + curr.stock, 0);
    }
});

module.exports = productSchema;