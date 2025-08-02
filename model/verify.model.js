const { model, Schema } = require("mongoose")

const VerifySchema = new Schema({

    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    token: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        default: () => new Date(Date.now() + 60 * 60 * 1000),
        index: { expires: "1s" },
    }
},
    {
        timestamps: true       // زمان ایجاد و ویرایش رو خودکار ذخیره می‌کنه
    })


const Verify = model("Verify", VerifySchema)

module.exports = Verify