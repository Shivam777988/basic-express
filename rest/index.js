const express = require('express');

const users = require('./MOCK_DATA.json'); // Update the path to the 'rest' folder
const app = express();
const fs=require("fs")
const PORT = 8000;

app.use(express.urlencoded({extended:false}))

app.get('/users', (req, res) => {
    const html=`
    <ul>
    ${users.map(users=>`<li>${users.first_name}</li>`).join("")}
    </ul>
    `
    res.send(html)
 });

// // Routes
app.get('/api/users', (req, res) => {
    return res.json(users);
});
// dynamic path parameters
app.get("/api/users/:id",(req,res)=>{
    const id=Number(req.params.id);
    const user=users.find((user)=>user.id===id);

    return res.json(user)

    
})

app.route("/api/users/:id").get((req,res)=>{
    const id=Number(req.params.id);
    const user=users.find((user)=>user.id===id);

    return res.json(user)})
  
    .patch((req,res)=>{return res.json({status:"pending"})})
    .delete((req,res)=>{return res.json({status:"pending"})})


    

// app.post("/api/users/:id",(req,res)=>{
   

//     return res.json({status:"pending"})

    
// })
// app.patch("/api/users/:id",(req,res)=>{
   
// //edit
//     return res.json({status:"pending"})

    
// })
// app.delete("/api/users/:id",(req,res)=>{
//    //delete

//     return res.json({status:"pending"})

    
// })
// to add from postman
app.post("/api/users",(req,res)=>{
    const body=req.body;
    // console.log("Body",body);
    
    users.push({...body,id:users.length+1});
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
        return res.json({status:"success",id:users.length+1})
    })
})

// Start the server
app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});
