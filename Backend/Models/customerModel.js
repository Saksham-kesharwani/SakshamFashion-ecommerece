const mongoose = require("mongoose");
const customerSchema = require("../Schemas/customerSchema");

const Customer = mongoose.model("Customer", customerSchema);

module.exports = Customer;