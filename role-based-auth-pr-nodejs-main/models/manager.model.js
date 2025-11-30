const mongoose = require('mongoose')

const managerSchema = new mongoose.Schema({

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

const ManagerData = mongoose.model('ManagerData', managerSchema)
module.exports = ManagerData