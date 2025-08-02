const { model, Schema } = require("mongoose")

const UserSchema = new Schema({

    username: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'email is invalid']
    },
    password: {
        type: String,
        required: true,
    },
    verify: {
        type: Boolean,
        default: false
    }
},
    {
        timestamps: true       // زمان ایجاد و ویرایش رو خودکار ذخیره می‌کنه
    })


const User = model("User", UserSchema)

module.exports = User