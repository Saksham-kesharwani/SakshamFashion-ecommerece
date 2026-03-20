const mongoose = require("mongoose");
const bannerSchema = require("../Schemas/bannerSchema");

const Banner = mongoose.model("Banner", bannerSchema);

module.exports = Banner;
