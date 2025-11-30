const express = require('express')
const taskRouter = express.Router()
const taskClt = require('../controllers/task.contorllers')
const verifyuser = require('../middlewares/authmiddleware')

taskRouter.post('/addTask',verifyuser, taskClt.createTask)


module.exports = taskRouter