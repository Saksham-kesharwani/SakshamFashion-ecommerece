const Collection = require("../Models/collectionModel");

// @desc Get all collections
const getAllCollections = async (req, res) => {
    try {
        const collections = await Collection.find().select('name _id').lean();
        res.json(collections);
    } catch (err) {
        console.error("Error fetching collections:", err);
        res.status(500).json({ error: "Failed to fetch collections" });
    }
};

module.exports = {
    getAllCollections
};
