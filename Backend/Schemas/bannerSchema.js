const mongoose = require("mongoose");
const { Schema } = mongoose;

const bannerSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    subtitle: {
        type: String,
        trim: true
    },
    image: {
        type: String,
        required: true
    },
    link: {
        type: String,
        default: '/'
    },
    active: {
        type: Boolean,
        default: true
    },
    order: {
        type: Number,
        default: 0
    },
    device: {
        type: String,
        enum: ['all', 'desktop', 'mobile'],
        default: 'all'
    }
}, { timestamps: true });

module.exports = bannerSchema;
