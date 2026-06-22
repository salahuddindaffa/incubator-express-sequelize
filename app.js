const express= require('express')
const app = express()
const port = 3000
const router = require('./routes')


app.set('view engine','ejs')
app.set('views','./view')
app.use(express.urlencoded({extended:false}))
router.get('/', (req, res) => {

    console.log('MASUK ROUTE /')

    res.send('TEST')

})
app.use('/', router)

app.listen(port,()=>{
    console.log(`running port${port}`);
})

