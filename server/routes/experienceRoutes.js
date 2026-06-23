const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

let experiences = [];

// Add experience
router.post("/", auth, (req, res) => {
  experiences.push({ id: Date.now(), ...req.body });
  res.json(experiences);
});

// Get all
router.get("/", (req, res) => {
  res.json(experiences);
});

// Delete
router.delete("/:id", auth, (req, res) => {
  experiences = experiences.filter(e => e.id != req.params.id);
  res.json({ message: "Deleted", experiences });
});

module.exports = router;