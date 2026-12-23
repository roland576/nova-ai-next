// Project management controller
// Database persistence will be connected in the next stage.

const databaseMessage =
  "Project database is not connected yet. Project data has not been saved.";

const unavailable = (res) => {
  return res.status(503).json({
    success: false,
    message: databaseMessage
  });
};

// Get all projects
exports.getProjects = (req, res) => {
  return unavailable(res);
};

// Get one project
exports.getProject = (req, res) => {
  return unavailable(res);
};

// Create a project
exports.createProject = (req, res) => {
  const { name, department } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "A valid project name is required."
    });
  }

  const allowedDepartments = [
    "movie",
    "music",
    "author",
    "development"
  ];

  if (!allowedDepartments.includes(department)) {
    return res.status(400).json({
      success: false,
      message: "A valid department is required."
    });
  }

  return unavailable(res);
};

// Update a project
exports.updateProject = (req, res) => {
  return unavailable(res);
};

// Delete a project
exports.deleteProject = (req, res) => {
  return unavailable(res);
};
