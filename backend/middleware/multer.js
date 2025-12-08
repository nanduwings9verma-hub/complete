const multer = require('multer');

// Memory storage (direct Cloudinary upload)
const storage = multer.memoryStorage();
const upload = multer({ storage });

module.exports = upload;
