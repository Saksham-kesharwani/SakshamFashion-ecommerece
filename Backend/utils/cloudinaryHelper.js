const { cloudinary } = require('../cloudConfig');

/**
 * Deletes an image from Cloudinary given its URL.
 * Extracts the public_id from the URL and calls the Cloudinary API.
 * @param {string} url - The full Cloudinary URL of the image.
 * @returns {Promise} - Resolves with the result of the deletion.
 */
const deleteFromCloudinary = async (url) => {
    try {
        if (!url) return null;

        // Cloudinary URL format: 
        // https://res.cloudinary.com/[cloud_name]/image/upload/v[version]/[folder]/[public_id].[ext]
        // We need: [folder]/[public_id]
        console.log(url);
        const parts = url.split('/');
        const fileNameWithExt = parts.pop(); // [public_id].[ext]
        const folder = parts.pop(); // sakshamfashion (or whatever folder)
        const publicId = `${folder}/${fileNameWithExt.split('.')[0]}`;

        console.log('Attempting to delete from Cloudinary:', publicId);
        const result = await cloudinary.uploader.destroy(publicId);
        return result;
    } catch (error) {
        console.error('Cloudinary Deletion Error:', error);
        throw error;
    }
};

module.exports = { deleteFromCloudinary };
