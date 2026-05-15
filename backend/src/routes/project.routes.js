const express = require("express");
const router = express.Router();

const {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} = require("../controllers/project.controller");
const { authenticate } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");

router.use(authenticate);
router.get("/", asyncHandler(getProjects));
router.post("/", asyncHandler(createProject));
router.put("/:id", asyncHandler(updateProject));
router.delete("/:id", asyncHandler(deleteProject));

module.exports = router;