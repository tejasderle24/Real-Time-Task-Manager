const { pool } = require("../config/db");
const { successResponse } = require("../utils/apiResponse");

/**
 * @desc Get all projects
 * @route GET /api/projects
 */
const getProjects = async (req, res) => {
  try {
    const [projects] = await pool.query(
      "SELECT * FROM projects ORDER BY created_at DESC"
    );

    return successResponse(
      res,
      projects,
      "Projects fetched successfully",
      200
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
      error: error.message,
    });
  }
};

/**
 * @desc Create new project
 * @route POST /api/projects
 */
const createProject = async (req, res) => {
  try {
    const { name, description, status, deadline } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Project name is required",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO projects 
      (name, description, status, deadline) 
      VALUES (?, ?, ?, ?)`,
      [
        name,
        description || null,
        status || "pending",
        deadline || null,
      ]
    );

    const [newProject] = await pool.query(
      "SELECT * FROM projects WHERE id = ?",
      [result.insertId]
    );

    return successResponse(
      res,
      newProject[0],
      "Project created successfully",
      201
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create project",
      error: error.message,
    });
  }
};

/**
 * @desc Update project
 * @route PUT /api/projects/:id
 */
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, status, deadline } = req.body;

    // Check project exists
    const [existingProject] = await pool.query(
      "SELECT * FROM projects WHERE id = ?",
      [id]
    );

    if (existingProject.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    await pool.query(
      `UPDATE projects 
       SET name = ?, 
           description = ?, 
           status = ?, 
           deadline = ?
       WHERE id = ?`,
      [name, description, status, deadline, id]
    );

    const [updatedProject] = await pool.query(
      "SELECT * FROM projects WHERE id = ?",
      [id]
    );

    return successResponse(
      res,
      updatedProject[0],
      "Project updated successfully",
      200
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update project",
      error: error.message,
    });
  }
};

/**
 * @desc Delete project
 * @route DELETE /api/projects/:id
 */
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    // Check project exists
    const [existingProject] = await pool.query(
      "SELECT * FROM projects WHERE id = ?",
      [id]
    );

    if (existingProject.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    await pool.query("DELETE FROM projects WHERE id = ?", [id]);

    return successResponse(
      res,
      null,
      "Project deleted successfully",
      200
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete project",
      error: error.message,
    });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};