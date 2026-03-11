const mongoose = require("mongoose");
const collectionSchema = require("../Schemas/collectionSchema");

const Collection = mongoose.model("Collection", collectionSchema);

module.exports = Collection;
