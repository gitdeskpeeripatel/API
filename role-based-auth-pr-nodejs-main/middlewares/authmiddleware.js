const jwt = require('jsonwebtoken');
const dotenv = require('../configs/configs');

const verifyuser = (req,res,next)=>{

    const {token} = req.cookies

    if(!token){
        console.log('access denied');
        return res.redirect('/authentication-login')
        
    }

    try {
        
        const decoded = jwt.verify(token, dotenv.secret_key)
        req.user = decoded
        res.locals.user = decoded
        return next()

    } catch (error) {
        console.log('invlaid token', error.message);
        return res.redirect('/authentication-login')
        
    }

}

module.exports = verifyuser