const router = require("express").Router();
const {
  addVisitor,
  getVisitors,
} = require("../controllers/visitorController");

const auth = require("../middleware/authMiddleware");

// public hit (frontend load time)
router.post("/", addVisitor);

// admin only
router.get("/", auth, getVisitors);

module.exports = router;