const express = require('express')
const app = express()
//middleware
app.use((req,res,next)=>{
console.log("it s on ");
next();
})
app.use((req,res,next)=>{
    console.log("it s on again  ");
    next();
    })
    

app.get('/', function (req, res) {
  res.send('Hello World')
})

app.get('/h', function (req, res,next) {
    // res.send('Hello World champion')
    return next(new Error("somehting went wrong"))
  })
  app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).send('Something broke!')
  })

app.listen(3000)
//middleware server request accpts in btw route and it we can stop the req and can perform something 
