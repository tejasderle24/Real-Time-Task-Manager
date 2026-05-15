const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const { authenticate } = require("../middleware/auth");

const {
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/task.controller");

const router = express.Router({ mergeParams: true });

router.use(authenticate);

router.get("/", asyncHandler(getTasks));
router.post("/", asyncHandler(createTask));

router.put("/:id", asyncHandler(updateTask));
router.patch("/:id", asyncHandler(updateTask));

router.patch("/:id/status", asyncHandler(updateTaskStatus));

router.delete("/:id", asyncHandler(deleteTask));

module.exports = router;
