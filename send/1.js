const express=require("express");
const app=express();
const port=3000;
app.get("/",(req,res)=>{
res.write("<h1>welconme</h1>")
res.send();
})
// app.get("/temp",(req,res)=>{
//     res.send([{
//         id:1,
//         name:"shoivam"
//     },
//     {
//         id:1,
//         name:"shoivam"
//     }])
    
    
// })
app.get("/temp",(req,res)=>{
    res.json([{
        id:1,
        name:"shoivam"
    },
    {
        id:1,
        name:"shoivam"
    }])
    
    
})
//the method are identical when an object or array is passed 
//but res.json() will also convert non -objects,
//such as null and undefined ,which are not valid json

app.listen(3000);