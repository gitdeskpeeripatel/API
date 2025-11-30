const express = require('express')
const employeeRouter = express.Router()
const employeeClt = require('../controllers/employee.controllers')

employeeRouter.post('/addEmployee', employeeClt.createEmployee)
employeeRouter.get('/employee/delete/:id', employeeClt.deleteEmployee)
employeeRouter.get('/employee/edit/:id', employeeClt.showEditEmployee)
employeeRouter.post('/employee/edit/:id', employeeClt.updateEmployee)

module.exports = employeeRouter