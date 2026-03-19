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
    category: {
        type: String,
        required: true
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
    collection: {
        type: Schema.Types.ObjectId,
        ref: 'Collection',
        required: false
    },
    stock: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
});

module.exports = productSchema;