const projects = require('../model/projectModel')
const users = require('../model/userModel')
const jwt = require('jsonwebtoken')

exports.registerController = async (req, res) => {
    // console.log('inside register controller');

    const { username, email, password } = req.body

    // console.log(username, email, password)
    // res.status(200).json("requiest recieved")

    try {
        const userExist = await users.findOne({ email })
        if (userExist) {
            // user already exists and data not proccessed
            res.status(406).json("user aleardy exists.")
        }
        else {
            const newUser = new users({username, email, password})
            await newUser.save()
            res.status(200).json(newUser)
        }
    }
    catch (err) {
        res.status(401).json(err)
    }
}

exports.loginController = async (req, res) => {
    const {email, password} = req.body

    try {
        const existingUser = await users.findOne({email, password})

        if(existingUser){
            // a token string is created when login is successfull and transfered to the client
            const token = jwt.sign({userId: existingUser._id}, process.env.JWT_PASSWORD)
            res.status(200).json({users : existingUser, token})
        }
        else {
            res.status(404).json("Invalid Email and password")
        }
    } catch (error) {
        res.status(401).json(error)
    }
}

exports.userProfileController = async (req, res) => {
    console.log("inside userProfileController");
    
    const userId = req.userId
    const {username, email, password, github, linkedin, profilePic} = req.body
    const uploadImg = req.file ? req.file.filename : profilePic
    
    try {
        const updateUser = await users.findByIdAndUpdate({_id: userId}, {username, email, password, github, linkedin, profilePic: uploadImg}, {new: true})
        await updateUser.save()
        res.status(200).json(updateUser)

    } catch (error) {
        res.status(401).json(error)
    }
}
