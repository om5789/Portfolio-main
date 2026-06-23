const router = require("express").Router();
const {
  createProject,
  getProjects,
  deleteProject,
} = require("../controllers/projectController");

const auth = require("../middleware/authMiddleware");

router.post("/", auth, createProject);
router.get("/", getProjects);
router.delete("/:id", auth, deleteProject);

module.exports = router;