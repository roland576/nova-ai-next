const express = require("express");
const router = express.Router();

const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject
} = require("../controllers/projects.controller");

// Get all projects
router.get("/", getProjects);

// Create a project
router.post("/", createProject);

// Get one project
router.get("/:id", getProject);

// Update a project
router.patch("/:id", updateProject);

// Delete a project
router.delete("/:id", deleteProject);

module.exports = router;
