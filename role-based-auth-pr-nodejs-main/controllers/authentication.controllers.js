const AdminData = require("../models/admin.model")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const dotenv = require("../configs/configs")

exports.signUpProcess = async (req,res)=>{

    try {
        
        const {password, confirmPassword, role} = req.body

        if(password === confirmPassword){

            req.body.password = await bcrypt.hash(req.body.password, 10)
            await AdminData.create({...req.body, role: role || 'employee'})
            console.log(req.body);
            return res.redirect('/authentication-login')
            
        }


    } catch (error) {
        console.error(error.message);
        return res.redirect(req.get('Referrer') || '/')

    }

}

exports.loginProcess = async (req,res)=>{

    try {
        const {email, password} = req.body
        const user = await AdminData.findOne({email})

        if(user){

            const isValid = await bcrypt.compare(password, user.password)

            if(isValid){

                const payload = {
                        id: user.id,
                        role: user.role
                    }

                const token = jwt.sign(payload, dotenv.secret_key)

                res.cookie('token', token)
                console.log("welcome" + user.role);
                return res.redirect('/')

            }else{
                console.log('password is invalid');
                return res.redirect(req.get('Referrer') || '/')   
            }

        }else{
            console.log('user not found');
            return res.redirect(req.get('Referrer') || '/')
            
        }

    } catch (error) {
        console.error(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }

}

exports.logout = (req,res)=>{

    res.clearCookie()
    return res.redirect('/authentication-login')

}