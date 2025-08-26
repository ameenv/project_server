const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        // @param 1- error | null -- the file type error check is carried out in client project, so null is passed
        // @param 2 - folder name
        callback(null, './uploads')

        // Note: @param 1- in case for error checking, Error() object is passed and @param 2- argument is false
    },
    filename: (req, file, callback) => {
        console.log(file)
        callback(null, `image-${Date.now()}-${file.originalname}`)
    }
})

const multerMiddleware = multer({storage})
module.exports = multerMiddleware