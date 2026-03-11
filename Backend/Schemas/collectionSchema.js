const mongoose = require("mongoose");
const { Schema } = mongoose;

const collectionSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },

    description: {
      type: String,
    },

    bannerImage: {
      type: String,
    },

    products: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      }
    ],
});

module.exports = collectionSchema;