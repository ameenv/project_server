const jwt = require('jsonwebtoken')

const jwtMiddleware = (req, res, next) => {
    console.log("inside jwtMiddleware");
    
    // receive token from header
    const token = req.header('authorization').split(" ")[1]

    try{
        const jwtResponse = jwt.verify(token, process.env.JWT_PASSWORD)
        console.log(jwtResponse);

        // userId - key added to 'req' object to access userId in projectController
        req.userId = jwtResponse.userId;

        // pass controll from middleware
        next()
    }
    catch(err){
        res.status(401).json(`authorization failed ${err}`)
    }
}

module.exports = jwtMiddleware