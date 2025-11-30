const mongoose = require('mongoose')

const employeeSchema = new mongoose.Schema({

    name : {
        type: String,
        require : true
    },

    email : {
        type: String,
        require : true
    },

    description : {
        type:String,
        require: true
    },

    department : {
        type: String,
        require: true
    }

}, {
    timestamps : true
})

const EmployeeData = mongoose.model('EmployeeData', employeeSchema)
module.exports = EmployeeData