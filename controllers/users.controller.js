const { json } = require('express');
const User = require('../model/user.model')
const Verify = require("../model/verify.model")
const bcrypt = require('bcrypt')
const crypto = require('crypto')
const sendEmail = require('../utils/sendEmail')
const jwt = require('jsonwebtoken')
const Task = require("../model/tasks.model");
const Directory = require('../model/directories.model');



const getAllUser = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}



const updateUser = async (req, res) => {
    const { userId } = req.user
    const body = req.body
    try {
        const user = await User.findByIdAndUpdate(userId, body, { new: true })
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}



const deleteUser = async (req, res) => {
    const { userId } = req.user
    try {
        const deletedUser = await User.findByIdAndDelete(userId)
        res.status(200).json(deletedUser)

    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}




const registerNewUser = async (req, res) => {
    try {
        const { password, ...info } = req.body
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await User.create({ password: hashedPassword, ...info })

        console.log(newUser);

        const verifyUser = await Verify.create({
            token: crypto.randomBytes(32).toString("hex"),
            userId: newUser._id
        })

        const linkEmailSend = `${process.env.BASE_URL}/api/user/verify/${newUser._id}/${verifyUser.token}`

        await sendEmail(newUser.email, "Verify Your Account", linkEmailSend)


        console.log("newUser: ", newUser);
        console.log("verifyUser: ", verifyUser);
        res.status(200).json(newUser)
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: error.message });
    }
}




const verifyUserEmail = async (req, res) => {
    try {
        const { userId, token } = req.params
        const user = await User.findById(userId)

        if (!user) {
            return res.status(404).json({ msg: "invalid link" })
        }

        const verifyToken = await Verify.findOne({ token, userId })
        if (!verifyToken) {
            return res.status(400).json({ msg: "invalid link" })
        }

        user.verify = true
        await user.save()
        await verifyToken.deleteOne()

        res.status(201).json({ msg: "user verified successfully" });


    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: error.message });
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ msg: "User not found" });
        }
        console.log(user);


        if (!user.verify) {
            return res.status(401).json({ msg: "Please verify your email first" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: "Invalid password or email" });
        }
        console.log(isMatch);

        const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, { expiresIn: "1d" });

        res.status(200).json({
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username,
            }
        });
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};










const getUserTasksByDirectory = async (req, res) => {
    try {
        const { userId } = req.user
        const { dirId } = req.params
        const tasks = await Task.find({
            userId,
            dirId
        })
        res.status(200).json(tasks)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}

const getDirectoryByUser = async (req, res) => {
    try {
        const { userId } = req.user
        const directories = await Directory.find({ userId })
        res.status(200).json(directories)
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}


module.exports = { deleteUser, getAllUser, updateUser, registerNewUser, verifyUserEmail, loginUser, getUserTasksByDirectory, getDirectoryByUser }
