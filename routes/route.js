const express = require('express')
const userController = require('../controller/userController')
const projectController = require('../controller/projectController')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const multerMiddleware = require('../middleware/multerMiddleware')

const router = new express.Router()

router.post('/register', userController.registerController)
router.post('/login', userController.loginController)
router.post('/add-project', jwtMiddleware, multerMiddleware.single("projectImg"), projectController.addProjectController)

module.exports = router