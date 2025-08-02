const express = require("express");
const router = express.Router();
const { createDirectory, deleteDirectory, getAllDirectories, updateDirectory } = require("../controllers/directories.controller")
const verifyToken = require("../middlewares/auth.middleware")

router.post("/", verifyToken, createDirectory);

// router.get("/:dirId/tasks", getTasksByDirectory);


router.get("/", verifyToken, getAllDirectories);
router.put("/:id", verifyToken, updateDirectory);
router.delete("/:id", verifyToken, deleteDirectory);

module.exports = router;