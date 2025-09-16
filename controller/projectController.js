const projects = require('../model/projectModel')

exports.addProjectController = async (req, res) => {
    console.log("inside addProjectController");

    const userId = req.userId
    console.log(userId);

    // multer -separate text context to key - "body"
    console.log("Body: \n", req.body);

    // multer -separate multimedia data to key - "file"
    console.log("File: \n", req.file);

    // object destructure key must match with client project keys (passed from reqBody.append("key", obj))
    const { title, language, github, website, overview } = req.body

    const projectImg = req.file.filename

    try {
        const existingProject = await projects.findOne({ github })
        if (existingProject) {
            res.status(406).json("Project already added...please add another one")
        }
        else {
            const newProject = new projects({ userId, title, language, github, website, overview, projectImg })
            await newProject.save()
            res.status(200).json(newProject)
        }
    } catch (error) {
        res.status(401).json(`adding project failed ${error}`)
    }
}

exports.homeProjectController = async (req, res) => {
    try {

        const homeProjects = await projects.find().limit(3)
        res.status(200).json(homeProjects)

    } catch (error) {
        res.status(401).json(error)
    }
}

exports.allProjectController = async (req, res) => {
    console.log("inside allprojects")

    // recieve query parameter passed from frontend
    const {search} = req.query

    try {
        const userId = req.userId

        const allProjects = await projects.find({ language: {$regex: search, $options: "i"} })
        res.status(200).json(allProjects)

    } catch (error) {
        res.status(401).json(error)
    }
}

exports.userProjectController = async (req, res) => {
    try {
        // const projectTitle = req.body.title.trim()
        const userId = req.userId

        const userProjects = await projects.find({ userId })
        res.status(200).json(userProjects)

    } catch (error) {
        res.status(401).json(error)
    }
}

exports.updateProjectController = async (req, res) => {
    console.log("inside updateProjectController");

    // path parameter
    const { id } = req.params

    const { title, language, github, website, overview, projectImg } = req.body

    // if only the user updates the image then, req.file key is generated, otherwise not
    const uploadImg = req.file ? req.file.filename : projectImg
    const userId = req.userId

    try {
        // the 3rd argument "new" for findByIdAndUpdate() is set to "true" to get the updated document object, 
        // if it is not passed the old object is returned
        const updateProject = await projects.findByIdAndUpdate({ _id: id }, { userId, title, language, github, website, overview, projectImg: uploadImg }, { new: true })

        // to save to mongodb
        await updateProject.save()

        res.status(200).json(updateProject)

    } catch (error) {
        res.status(401).json(error)
    }
}

exports.deleteProjectController = async (req, res) => {

    console.log("inside deleteController")

    const { id } = req.params

    try {
        
        const deleteProject = await projects.findByIdAndDelete({ _id: id })
        res.status(200).json(deleteProject)

    } catch (error) {
        res.status(401).json(error)
    }
}