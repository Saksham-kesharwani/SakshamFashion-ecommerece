const Banner = require("../Models/bannerModel");

const getAllBanners = async (req, res) => {
    const banners = await Banner.find({}).sort({ order: 1 });
    return res.json(banners);
};

const getActiveBanners = async (req, res) => {
    const banners = await Banner.find({ active: true }).sort({ order: 1 });
    return res.json(banners);
};

const createBanner = async (req, res) => {
    const banner = new Banner(req.body);
    const savedBanner = await banner.save();
    res.json(savedBanner);
};

const updateBanner = async (req, res) => {
    const id = req.params.id;
    const update = req.body;
    const updatedBanner = await Banner.findByIdAndUpdate(id, update, { new: true });
    if (!updatedBanner) {
        return res.status(404).json({ message: "Banner not found" });
    }
    res.json(updatedBanner);
};

const { deleteFromCloudinary } = require("../utils/cloudinaryHelper");

const deleteBanner = async (req, res) => {
    const id = req.params.id;
    const banner = await Banner.findById(id);
    if (!banner) {
        return res.status(404).json({ message: "Banner not found" });
    }

    if (banner.image) {
        await deleteFromCloudinary(banner.image);
    }

    await Banner.findByIdAndDelete(id);
    res.json({ message: "Banner deleted successfully" });
};

module.exports = {
    getAllBanners,
    getActiveBanners,
    createBanner,
    updateBanner,
    deleteBanner
};
