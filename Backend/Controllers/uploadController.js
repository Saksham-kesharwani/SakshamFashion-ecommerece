const { deleteFromCloudinary } = require('../utils/cloudinaryHelper');

const uploadImage = (req, res) => {
  try {
    if (!req.file) {
      console.error('SERVER_UPLOAD_CONTROLLER_ERROR: No file received');
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const imageUrl = req.file.path;
    console.log('UPLOAD_SUCCESS:', imageUrl);

    res.status(200).json({
      message: 'Image uploaded successfully',
      url: imageUrl
    });
  } catch (error) {
    console.error('SERVER_UPLOAD_EXCEPTION:', error);
    res.status(500).json({ message: 'Internal Server Error during upload processing' });
  }
};

const deleteImage = async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) {
            return res.status(400).json({ message: 'No image URL provided' });
        }

        const result = await deleteFromCloudinary(url);
        res.status(200).json({ message: 'Image deleted successfully', result });
    } catch (error) {
        console.error('SERVER_DELETE_UPLOAD_ERROR:', error);
        res.status(500).json({ message: 'Failed to delete image from Cloudinary' });
    }
};

module.exports = { uploadImage, deleteImage };
