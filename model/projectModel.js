const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema({
    userId: {
        type: String,
        unique: true,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    language: {
        type: String,
        required: true
    },
    github: {
        type: String,
        unique: true,
        required: true
    },
    website: {
        type: String,
        required: true
    },
    overview: {
        type: String,
        required: true
    },
    projectImg: {
        type: String,
        required: true
    }
})

// @param - projects - collection name automatically created when data arrives
const projects = mongoose.model("projects", projectSchema)
module.exports = projects