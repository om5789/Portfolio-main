const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const auth = require("../middleware/authMiddleware");

// ✅ ADD THIS HERE (TOP LEVEL SAFETY CHECK)
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}
// storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, "resume-" + Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Upload resume
router.post("/upload", auth, upload.single("resume"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  res.json({
    message: "Resume uploaded successfully",
    filePath: req.file.path,
  });
});

// Get resume list (optional)
router.get("/", auth, (req, res) => {
  const files = fs.readdirSync("uploads/");
  res.json(files);
});

// Delete resume
router.delete("/:filename", auth, (req, res) => {
  const filePath = `uploads/${req.params.filename}`;

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    return res.json({ message: "Deleted successfully" });
  }

  res.status(404).json({ message: "File not found" });
});

module.exports = router;