const express = require('express')
const dotenv = require('./configs/configs')
const database = require('./configs/database')
const router = require('./routes')
const bodyParser = require('body-parser')
const cookieParser = require('cookie-parser')
const verifyuser = require('./middlewares/authmiddleware')
const app = express()
const port = dotenv.port || 6759 

app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use(bodyParser.urlencoded({extended : true}))
app.use(cookieParser())
app.use('/', router)

app.listen(port, (err)=>{

    if(err){
        console.error(err.message);

    }else{
        database
        console.log('server is started');
        console.log('http://localhost:' + port);

    }

})