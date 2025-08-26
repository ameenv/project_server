const projects = require('../model/projectModel')

exports.addProjectController = async (req, res) => {
    console.log("inside addProjectController");
    
    const userId = req.userId
    console.log(userId);
    
    // multer separate text context to key - "body"
    console.log(req.body);
    
    // multer separate multimedia data to key - "file"
    console.log(req.file);

    // object destructure key must match with client project keys (passed from reqBody.append("key", obj))
    const { title, language, github, website, overview } = req.body

    const projectImg = req.file.filename

    try {
        const existingProject = await projects.findOne({github})
        if(existingProject){
            res.status(406).json("Project already added...please add another one")
        }
        else {
            const newProject = new projects({userId, title, language, github, website, overview, projectImg})
            await newProject.save()
            res.status(200).json(newProject)
        }
    } catch (error) {
        res.status(401).json("adding project failed")
    }
}