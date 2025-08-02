const express = require("express")
const router = express.Router()
const { deleteUser, getAllUser, updateUser, registerNewUser, verifyUserEmail, loginUser, getUserTasksByDirectory, getDirectoryByUser } = require('../controllers/users.controller')
const verifyToken = require("../middlewares/auth.middleware")

router.get('/', getAllUser)


router.get("/tasks/:dirId", verifyToken, getUserTasksByDirectory);
router.get("/directories", verifyToken, getDirectoryByUser);


router.post('/', registerNewUser)
router.get('/verify/:userId/:token', verifyUserEmail)
router.post('/login', loginUser)


router.put('/:id', verifyToken, updateUser)
router.delete('/:id', verifyToken, deleteUser)




module.exports = router