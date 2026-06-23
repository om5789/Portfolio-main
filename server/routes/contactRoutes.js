const router = require("express").Router();
const {
  addMessage,
  getMessages,
} = require("../controllers/contactController");

const auth = require("../middleware/authMiddleware");

router.post("/", addMessage);
router.get("/", auth, getMessages);

module.exports = router;