const multer = require("multer");

const storage = multer.memoryStorage(); // IMPORTANT (fast)

module.exports = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});
