require("dotenv").config()
const express = require("express")
const cors = require("cors")

const cookieParser = require("cookie-parser");
const taskRouter = require("../server/routes/tasks.route")
const directoryRouter = require("../server/routes/directories.route")
const userRouter = require("../server/routes/user.route")


const app = express()

app.use(cors(), express.json(), express.urlencoded({ extended: true }))

app.use(cookieParser());

const { connectDB } = require("./db/connectDB");
// app.use("/api/directories/", directoriesRouter)
app.use("/api/tasks/", taskRouter)
app.use("/api/directories/", directoryRouter)
app.use("/api/user/", userRouter)


const PORT = process.env.PORT || 3000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(PORT, () => {
            console.log(`server is running on port ${PORT} and connected to DB`);
        });
        console.log(PORT);
    } catch (error) {
        console.log(error);
    }
};

start();