const express = require('express')
const pagesRouter = require('./pages.routes')
const managerRouter = require('./manager.routes')
const employeeRouter = require('./employee.routes')
const adminRouter = require('./auth.routes')
const router = express.Router()

router.use('/', pagesRouter)
router.use('/', managerRouter)
router.use('/', employeeRouter)
router.use('/', adminRouter)
router.use('/', taskRouter)

module.exports = router