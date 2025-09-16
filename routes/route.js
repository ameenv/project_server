const express = require('express')
const userController = require('../controller/userController')
const projectController = require('../controller/projectController')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const multerMiddleware = require('../middleware/multerMiddleware')

const router = new express.Router()

router.post('/register', userController.registerController)
router.post('/login', userController.loginController)

// @param - function 'single()' - name of the variale passed in is the file name -  multipart/form-data 
router.post('/add-project', jwtMiddleware, multerMiddleware.single("projectImg"), projectController.addProjectController)
router.get('/get-homeprojects', projectController.homeProjectController)
router.get('/get-allprojects', jwtMiddleware, projectController.allProjectController)
router.get('/get-userprojects', jwtMiddleware, projectController.userProjectController)

router.put('/edit/project/:id', jwtMiddleware, multerMiddleware.single("projectImg"), projectController.updateProjectController)

router.delete('/delete/project/:id', jwtMiddleware, projectController.deleteProjectController)

router.put('/edit/profile', jwtMiddleware, multerMiddleware.single("profilePic"), userController.userProfileController)

module.exports = router

// create - create document
// 