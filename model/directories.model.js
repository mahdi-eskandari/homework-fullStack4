const mongoose = require("mongoose")

const directorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, { timestamps: true })

const Directory = mongoose.model("directory", directorySchema)

module.exports = Directory