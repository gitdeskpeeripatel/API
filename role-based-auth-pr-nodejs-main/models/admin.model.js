const mongoose = require('mongoose')

const adminSchema = new mongoose.Schema({

    name : {
        type: String,
        require : true
    },

    email : {
        type: String,
        require : true,
        unique: true
    },

    password : {
        type:String,
        require: true
    },

    role : {
        type:String,
        enum: ['admin', 'employee', 'manager'],
        default : 'employee',
        require: true
    }

}, {
    timestamps : true
})

const AdminData = mongoose.model('AdminData', adminSchema)
module.exports = AdminData