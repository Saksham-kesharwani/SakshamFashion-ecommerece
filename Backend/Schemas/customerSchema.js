const { Schema } = require("mongoose");

const customerSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  phone: {
    type: Number,
    required: true,
    unique: true
  },
  address: {
    type: String,
    default: ""
  },
  password: {
    type: String,
    select: false
  }
});

module.exports = customerSchema;