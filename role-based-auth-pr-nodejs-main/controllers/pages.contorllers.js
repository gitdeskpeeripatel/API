const EmployeeData = require("../models/employee.model")
const ManagerData = require("../models/manager.model")

exports.loginPage = (req,res)=>{
   return res.render('./pages/authentication-login')
}

exports.registerPage = (req,res)=>{
    return res.render('./pages/authentication-register')
}

exports.dashboardPage = async (req,res)=>{
    const manager = await ManagerData.find({})
    const employee = await EmployeeData.find({})
    return res.render('index', {manager, employee})
}

exports.addManagerPage = (req,res)=>{
    return res.render('./pages/addmanager')
}

exports.editFormPage = async (req,res)=>{
    return res.render('./pages/editFormPage')
}

exports.managerListPage = async (req,res)=>{

    const manager = await ManagerData.find({})
    return res.render('./pages/managerList',{manager})
}

exports.addEmployeePage = (req,res)=>{
    return res.render('./pages/addEmployee')
}

exports.employeeListPage = async (req,res)=>{

    const employee = await EmployeeData.find({})
    return res.render('./pages/employeeList',{employee})
}

exports.editEmployeeFormPage = async (req,res)=>{
    return res.render('./pages/editEmployeeFormPage')
}

exports.addTaskPage = async (req,res)=>{
    return res.render('./pages/addTask')
}

