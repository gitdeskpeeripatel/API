const express = require('express')
const adminRouter = express.Router()
const authClt = require('../controllers/authentication.controllers')

adminRouter.post('/register', authClt.signUpProcess);
adminRouter.post('/login', authClt.loginProcess);
adminRouter.get('/logout', authClt.logout);

module.exports = adminRouter