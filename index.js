require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./routes/route')
require('./db/dbConnection')


// create express server
const pfServer = express()

// enable cors in server
pfServer.use(cors())

// use default middleware
pfServer.use(express.json())

// routes
pfServer.use(router)

pfServer.use('/uploads', express.static('./uploads'))

// create a port for server
const PORT = process.env.PORT || 3000

pfServer.listen(PORT, () => {
    console.log(`pfServer running at port: ${PORT}`)
})

// routes
// pfServer.get('/', (req, res) => {
//     res.status(200).send(`
//         <h1 style="color: red">Server created and waiting for client request</h1>
//         `)
// })