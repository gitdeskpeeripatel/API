const EmployeeData = require("../models/employee.model")

exports.createEmployee = async (req,res)=>{

    try {
        
        await EmployeeData.create(req.body)
        console.log(req.body);
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
        
    }

}
exports.deleteEmployee = async (req,res)=>{

    try {
        
        const {id} = req.params
        await EmployeeData.findByIdAndDelete(id)
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }

}

exports.showEditEmployee = async (req,res)=>{

    try {
        
        const {id} = req.params
        const employee = await EmployeeData.findById(id)
        return res.render( './pages/editEmployeeFormPage',{employee})

    } catch (error) {
        
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }

}

exports.updateEmployee = async (req,res)=>{

    try {
        
        const {id} = req.params
        const updatedEmployee = req.body
        await EmployeeData.findByIdAndUpdate(id, updatedEmployee, {new: true})
        return res.redirect('/employeeList')

    } catch (error) {
        
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }


}