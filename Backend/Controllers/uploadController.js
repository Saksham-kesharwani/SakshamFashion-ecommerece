const uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const protocol = req.protocol;
  const host = req.get('host');
  // Use the host from requested URL to build the local URL
  const imageUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

  res.status(200).json({
    message: 'Image uploaded successfully',
    url: imageUrl
  });
};

module.exports = { uploadImage };
