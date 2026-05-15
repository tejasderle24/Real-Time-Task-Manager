// const { successResponse } = require("../utils/apiResponse");

// const getTasks = async (req, res) => {
//   return successResponse(res, [], "Tasks endpoint scaffolded", 200);
// };

// const createTask = async (req, res) => {
//   return successResponse(res, null, "Create task endpoint scaffolded", 201);
// };

// module.exports = { getTasks, createTask };


const { pool } = require("../config/db");
const { successResponse } = require("../utils/apiResponse");

/**
 * @desc Get all tasks
 * @route GET /api/tasks
 */
const getTasks = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { status, priority, search } = req.query;

    let query = "SELECT * FROM tasks WHERE 1=1";
    const values = [];

    if (projectId) {
      query += " AND project_id = ?";
      values.push(projectId);
    }

    if (status) {
      query += " AND status = ?";
      values.push(status);
    }

    if (priority) {
      query += " AND priority = ?";
      values.push(priority);
    }

    if (search) {
      query += " AND title LIKE ?";
      values.push(`%${search}%`);
    }

    query += " ORDER BY created_at DESC";

    const [tasks] = await pool.query(query, values);

    return successResponse(
      res,
      tasks,
      "Tasks fetched successfully",
      200
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
      error: error.message,
    });
  }
};

/**
 * @desc Create task
 * @route POST /api/tasks
 */
// const createTask = async (req, res) => {
//   try {
//     const { projectId } = req.params;
//     const {
//       title,
//       description,
//       status,
//       priority,
//       due_date,
//       project_id,
//     } = req.body;

//     // Validation
//     if (!title) {
//       return res.status(400).json({
//         success: false,
//         message: "Task title is required",
//       });
//     }

//     const [result] = await pool.query(
//       `INSERT INTO tasks
//       (title, description, status, priority, due_date, project_id)
//       VALUES (?, ?, ?, ?, ?, ?)`,
//       [
//         title,
//         description || null,
//         status || "pending",
//         priority || "medium",
//         due_date || null,
//         projectId || project_id || null,
//       ]
//     );

//     const [newTask] = await pool.query(
//       "SELECT * FROM tasks WHERE id = ?",
//       [result.insertId]
//     );

//     return successResponse(
//       res,
//       newTask[0],
//       "Task created successfully",
//       201
//     );
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Failed to create task",
//       error: error.message,
//     });
//   }
// };


const createTask = async (req, res) => {
  try {
    const { projectId } = req.params;

    const {
      title,
      description,
      status,
      priority,
      due_date,
      dueDate,
      project_id,
    } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }

    const finalDueDate = due_date || dueDate || null;

    const [result] = await pool.query(
      `INSERT INTO tasks
      (title, description, status, priority, due_date, project_id)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        title,
        description || null,
        status || "pending",
        priority || "medium",
        finalDueDate,
        projectId || project_id || null,
      ]
    );

    const [newTask] = await pool.query(
      "SELECT * FROM tasks WHERE id = ?",
      [result.insertId]
    );

    return successResponse(
      res,
      newTask[0],
      "Task created successfully",
      201
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create task",
      error: error.message,
    });
  }
};

/**
 * @desc Update task
 * @route PUT /api/tasks/:id
 */
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const { title, description, status, priority, due_date, dueDate, project_id, projectId } = req.body;

    // Check if task exists
    const [existingTask] = await pool.query(
      "SELECT * FROM tasks WHERE id = ?",
      [id]
    );

    if (existingTask.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const currentTask = existingTask[0];

    const nextTitle = title ?? currentTask.title;
    const nextDescription = description ?? currentTask.description;
    const nextStatus = status ?? currentTask.status;
    const nextPriority = priority ?? currentTask.priority;
    const nextDueDate = (due_date ?? dueDate) ?? currentTask.due_date;
    const nextProjectId = (project_id ?? projectId) ?? currentTask.project_id;

    await pool.query(
      `UPDATE tasks
       SET title = ?,
           description = ?,
           status = ?,
           priority = ?,
           due_date = ?,
           project_id = ?
       WHERE id = ?`,
      [
        nextTitle,
        nextDescription,
        nextStatus,
        nextPriority,
        nextDueDate,
        nextProjectId,
        id,
      ]
    );

    const [updatedTask] = await pool.query(
      "SELECT * FROM tasks WHERE id = ?",
      [id]
    );

    return successResponse(
      res,
      updatedTask[0],
      "Task updated successfully",
      200
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update task",
      error: error.message,
    });
  }
};

/**
 * @desc Update task status
 * @route PATCH /api/tasks/:id/status
 */
const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const statusMap = {
      todo: "pending",
      in_progress: "in-progress",
      done: "completed",
      pending: "pending",
      "in-progress": "in-progress",
      completed: "completed",
    };

    const normalizedStatus = statusMap[status];

    if (!normalizedStatus) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status",
      });
    }

    const [existingTask] = await pool.query(
      "SELECT * FROM tasks WHERE id = ?",
      [id]
    );

    if (existingTask.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await pool.query(
      "UPDATE tasks SET status = ? WHERE id = ?",
      [normalizedStatus, id]
    );

    const [updatedTask] = await pool.query(
      "SELECT * FROM tasks WHERE id = ?",
      [id]
    );

    return successResponse(
      res,
      updatedTask[0],
      "Task status updated successfully",
      200
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update task status",
      error: error.message,
    });
  }
};

/**
 * @desc Delete task
 * @route DELETE /api/tasks/:id
 */
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const [existingTask] = await pool.query(
      "SELECT * FROM tasks WHERE id = ?",
      [id]
    );

    if (existingTask.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await pool.query("DELETE FROM tasks WHERE id = ?", [id]);

    return successResponse(
      res,
      null,
      "Task deleted successfully",
      200
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete task",
      error: error.message,
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
