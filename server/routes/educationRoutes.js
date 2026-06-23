const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

let education = [];

// Add education
router.post("/", auth, (req, res) => {
  education.push({ id: Date.now(), ...req.body });
  res.json(education);
});

// Get all
router.get("/", (req, res) => {
  res.json(education);
});

// Delete
router.delete("/:id", auth, (req, res) => {
  education = education.filter(e => e.id != req.params.id);
  res.json({ message: "Deleted", education });
});

module.exports = router;