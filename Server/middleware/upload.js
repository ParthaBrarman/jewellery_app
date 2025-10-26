import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, "uploads/"); // folder name
  },
  filename: function(req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // e.g. 172451234.png
  }
});

const upload = multer({ storage: storage });

export default upload;
