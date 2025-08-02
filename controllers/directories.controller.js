const Directory = require("../model/directories.model")
const Task = require("../model/tasks.model")

const createDirectory = async (req, res) => {
    try {
        const { userId } = req.user
        const newDir = await Directory.create({ ...req.body, userId })
        res.status(201).json(newDir)
    } catch (error) {
        if (error.code === 11000) {  // این کد خطای duplicate key هست
            return res.status(400).json({ msg: "Directory name already exists." });
        }
        res.status(500).json({ msg: error.message });
    }
};




const getAllDirectories = async (req, res) => {
    try {
        const { userId } = req.user
        const dirs = await Directory.find(userId)
        res.status(200).json(dirs)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};




const updateDirectory = async (req, res) => {
    const { id } = req.params
    const { userId } = req.user
    try {
        const updateDir = await Directory.findByIdAndUpdate({ _id: id, userId }, { name: req.body.name }, { new: true })
        if (!updateDir) {
            return res.status(404).json({ msg: "Directory not found or unauthorized" });

        }

        res.status(200).json(updateDir)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};



const deleteDirectory = async (req, res) => {
    const { id } = req.params
    const { userId } = req.user
    try {
        const deleteDir = await Directory.findByIdAndDelete({ _id: id, userId })
        if (!deleteDir) {
            return res.status(404).json({ msg: "Directory not found or unauthorized" });
        }

        res.status(200).json(deleteDir)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};




// const getTasksByDirectory = async (req, res) => {
//     try {
//         const { dirId } = req.params
//         const tasks = await Task.find({ dirId });
//         res.status(200).json(tasks)
//     } catch (error) {
//         res.status(500).json({ msg: error.message });
//     }
// };



module.exports = { createDirectory, deleteDirectory, updateDirectory, getAllDirectories }