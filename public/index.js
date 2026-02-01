const path=require("path")
const express = require('express')
const app = express()

//routing 
//relative absolute
   console.log(path.join(__dirname,'../public'));
const staticPath=path.join(__dirname,"../public");
 console.log(staticPath);

app.use(express.static(staticPath));


app.get('/', function (req, res) {
  res.send('Hello World')
})

app.get('/h', function (req, res) {
    res.send('Hello World champion')
  })

app.listen(3000)
//middleware server request accpts in btw route and it we can stop the req and can perform something 
