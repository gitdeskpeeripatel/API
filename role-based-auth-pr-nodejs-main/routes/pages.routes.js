const express = require('express')
const pagesRouter = express.Router()
const pagesClt = require('../controllers/pages.contorllers.js')
const verifyuser = require('../middlewares/authmiddleware.js')

pagesRouter.get('/authentication-login', pagesClt.loginPage)
pagesRouter.get('/authentication-register', pagesClt.registerPage)

pagesRouter.get('/',verifyuser, pagesClt.dashboardPage)
pagesRouter.get('/addmanager',verifyuser, pagesClt.addManagerPage)
pagesRouter.get('/managerList',verifyuser, pagesClt.managerListPage)
pagesRouter.get('/managerList',verifyuser, pagesClt.editFormPage)

pagesRouter.get('/addEmployee',verifyuser, pagesClt.addEmployeePage)
pagesRouter.get('/employeeList',verifyuser, pagesClt.employeeListPage)
pagesRouter.get('/employeeList',verifyuser, pagesClt.editEmployeeFormPage)

pagesRouter.get('/addTask',verifyuser, pagesClt.addTaskPage)
pagesRouter.get('/taskList',verifyuser, pagesClt.TaskListPage)

module.exports = pagesRouter