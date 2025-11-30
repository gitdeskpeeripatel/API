const ManagerData = require("../models/manager.model")

exports.createManager = async (req,res)=>{

    try {
        
        await ManagerData.create(req.body)
        console.log(req.body);
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
        
    }

}
exports.deleteManager = async (req,res)=>{

    try {
        
        const {id} = req.params
        await ManagerData.findByIdAndDelete(id)
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }

}

exports.showEditManager = async (req,res)=>{

    try {
        
        const {id} = req.params
        const manager = await ManagerData.findById(id)
        return res.render( './pages/editFormPage',{manager})

    } catch (error) {
        
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }

}
exports.updateManager = async (req,res)=>{

    try {
        
        const {id} = req.params
        const updatedManager = req.body
        const manager = await ManagerData.findByIdAndUpdate(id, updatedManager, {new: true})
        return res.redirect('/managerList')

    } catch (error) {
        
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }


}