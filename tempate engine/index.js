//dynamic data utilization ejs, pug and handlebars in express.js
const express=require("express")
const path=require("path")
const app=express()
const port=4000;
// console.log(path.join(__dirname,"../public"));
//to set the view engine 
 const staticPath=path.join(__dirname,"../public");
const templatePath=path.join(__dirname,"../ex");
console.log(templatePath);

app.set("view engine","ejs")
 app.set("views",templatePath);

//we can customize the name of view directory 

 app.use(express.static(staticPath));
//template engine route
app.get("/hello",(req,res)=>{
    res.render("index")
})
app.get("/",(req,res)=>{
    res.send("hello for the express server")
});

app.listen(port,()=>{
    console.log(`listening to port${port}`);
    

});