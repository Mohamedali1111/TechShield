
const multer = require('multer');
const path = require('path');
const fs = require('fs');

//create the temp image 
const tempDir = path.join(__dirname, '../../public/images/organizations');
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, tempDir); 
  },
  filename: (req, file, cb) => {
    //add time to avoid conflicts or collapses 
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Set the maximum size to 5MB
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) cb(null, true);
    else cb(new Error('Only image files (jpg, jpeg, png) are allowed.'));
  }
});

module.exports = upload;
