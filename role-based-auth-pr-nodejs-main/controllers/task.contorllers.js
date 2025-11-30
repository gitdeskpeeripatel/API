const TaskData = require("../models/task.model")

exports.createTask = async (req,res)=>{

    try {
        
        const {assignedToId} = req.body
        const managerId = req.user.id
        const task = await TaskData.create({...req.body, assignedBy: managerId, assignedTo:assignedToId })
        await task.save()
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')

    }

}

exports.deleteTask = async(req,res)=>{

    try {
        
        const {id} = req.params
        await TaskData.findByIdAndDelete(id)
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
        
    }

}