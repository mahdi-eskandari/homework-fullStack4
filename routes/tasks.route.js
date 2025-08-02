const express = require("express")
const router = express.Router()
const { createTask, deleteTask, getAllTasks, updateTask } = require("../controllers/tasks.controller")
const verifyToken = require("../middlewares/auth.middleware")


router.get("/", verifyToken, getAllTasks)
// router.get("/directories/:dirId/", getTasksByDirectory);
// router.get("/user/:userId/", getTaskByUser);
router.post("/", verifyToken, createTask)
router.patch("/:id", verifyToken, updateTask)
router.delete("/:id", verifyToken, deleteTask)

module.exports = router