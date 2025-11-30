const express = require('express')
const managerRouter = express.Router()
const managerClt = require('../controllers/manager.controllers')

managerRouter.post('/addmanager', managerClt.createManager)
managerRouter.get('/manager/delete/:id', managerClt.deleteManager)
managerRouter.get('/manager/edit/:id', managerClt.showEditManager)
managerRouter.post('/manager/edit/:id', managerClt.updateManager)

module.exports = managerRouter 