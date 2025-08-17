const express = require('express');
const cors = require('cors'); 
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
})

let users = [
    {id:1,name:"ZawRain",email:"zawrain@gmail.com"},
    {id:2,name:"Hector",email:"hector@gmail.com"},
    {id:3,name:"Qinn",email:"qinn@gmail.com"},
    {id:4,name:"Jame",email:"jame@gmail.com"},
    {id:5,name:"William",email:"william@gmail.com"}
];


// show users 
app.get("/api/users",(req,res)=>{
    res.json(users);
});

// add new user
app.post("/api/users",(req,res)=>{

    const newuser = { id:Date.now() , ...req.body};
    users.push(newuser);
    res.status(200).json(newuser);
    
});

// edit user
app.put("/api/users/:id",(req,res)=>{

    const {id} = req.params;
    users = users.map(user=> user.id == id ? {...user, ...req.body} : user) 
    res.json(users);
});

// delete user
app.delete("/api/users/:id",(req,res)=>{

    const {id} = req.params;

    const finduser = users.find(user=>user.id == id);

    if(!finduser){
        return res.status(404).json({message:"User not found"})
    }

    users = users.filter(user=> user.id != id)
    res.json({id});

});

