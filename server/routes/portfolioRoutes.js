const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

// Simple portfolio metadata API
let portfolioData = {
  name: "My Portfolio",
  description: "Full Stack Developer Portfolio",
  github: "",
  linkedin: "",
};

// Get portfolio data
router.get("/", (req, res) => {
  res.json(portfolioData);
});

// Update portfolio (admin)
router.put("/", auth, (req, res) => {
  portfolioData = { ...portfolioData, ...req.body };
  res.json({ message: "Updated", portfolioData });
});

module.exports = router;