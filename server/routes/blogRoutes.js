const router = require("express").Router();
const { createBlog, getBlogs } = require("../controllers/blogController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, createBlog);
router.get("/", getBlogs);

module.exports = router;