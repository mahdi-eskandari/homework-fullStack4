const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },
    description: String,
    completed: {
        type: Boolean,
        default: false
    },
    important: {
        type: Boolean,
        default: false
    },
    deadline: {
        type: Date,
        required: true
    },
    dirId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Directory",
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }

})


const Task = mongoose.model("Task", taskSchema)

module.exports = Task 