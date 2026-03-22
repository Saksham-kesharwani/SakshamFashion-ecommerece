const Banner = require("../Models/bannerModel");

// @desc Get all banners
const getAllBanners = async (req, res) => {
    try {
        const banners = await Banner.find({}).sort({ order: 1 });
        return res.json(banners);
    } catch (err) {
        console.error("Error fetching banners:", err);
        return res.status(500).json({ error: "Failed to fetch banners" });
    }
};

// @desc Get active banners for Hero
const getActiveBanners = async (req, res) => {
    try {
        const banners = await Banner.find({ active: true }).sort({ order: 1 });
        return res.json(banners);
    } catch (err) {
        console.error("Error fetching active banners:", err);
        return res.status(500).json({ error: "Failed to fetch banners" });
    }
};

// @desc Create a new banner
const createBanner = async (req, res) => {
    try {
        const banner = new Banner(req.body);
        const savedBanner = await banner.save();
        res.json(savedBanner);
    } catch (error) {
        console.error("Error creating banner:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc Update a banner
const updateBanner = async (req, res) => {
    try {
        const id = req.params.id;
        const update = req.body;
        const updatedBanner = await Banner.findByIdAndUpdate(id, update, { new: true });
        if (!updatedBanner) {
            return res.status(404).json({ message: "Banner not found" });
        }
        res.json(updatedBanner);
    } catch (error) {
        console.error("Error updating banner:", error);
        res.status(500).json({ message: "Server error" });
    }
};

const { deleteFromCloudinary } = require("../utils/cloudinaryHelper");

// @desc Delete a banner
const deleteBanner = async (req, res) => {
    try {
        const id = req.params.id;
        const banner = await Banner.findById(id);
        if (!banner) {
            return res.status(404).json({ message: "Banner not found" });
        }

        // Delete image from Cloudinary if it exists
        if (banner.image) {
            await deleteFromCloudinary(banner.image);
        }

        await Banner.findByIdAndDelete(id);
        res.json({ message: "Banner deleted successfully" });
    } catch (error) {
        console.error("Error deleting banner:", error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = {
    getAllBanners,
    getActiveBanners,
    createBanner,
    updateBanner,
    deleteBanner
};
