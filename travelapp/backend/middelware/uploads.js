const multer = require("multer");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

// Define upload folder path
const uploadDir = path.join(__dirname, "..", "uploads");

// Create folder if not exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({storage:storage});

module.exports = upload;