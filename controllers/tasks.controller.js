const Task = require("../model/tasks.model")

const getAllTasks = async (req, res) => {
    try {
        const { userId } = req.user
        const tasks = await Task.find({ userId })
        res.status(200).json(tasks)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}



const createTask = async (req, res) => {
    try {
        const { userId } = req.user
        const newTask = await Task.create({ ...req.body, userId })
        res.status(201).json(newTask)
        console.log(newTask);
    } catch (error) {
        res.status(500).json({ msg: error.message });
        console.log(error);
    }
}



const updateTask = async (req, res) => {
    const { id } = req.params
    const { userId } = req.user
    try {
        const newTask = await Task.findOneAndUpdate({ _id: id, userId }, req.body, { new: true })
        res.status(200).json(newTask)

    } catch (error) {
        res.status(500).json({ msg: error.message });
        console.log(error);
    }
}



const deleteTask = async (req, res) => {
    const { id } = req.params
    const { userId } = req.user
    try {
        const deleteTask = await Task.findOneAndDelete({ _id: id, userId })
        res.status(200).json(deleteTask)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}
// http://localhost:4000/api/tasks//directories/:dirId/tasks


// {
// "title": "ali",
//     "deadline": "2025-10-20T00:00:00.000Z",
//     "dirId": "687fc707397f1a4fb1756f3a"
// }

// 687fc707397f1a4fb1756f3a






module.exports = { createTask, deleteTask, getAllTasks, updateTask }