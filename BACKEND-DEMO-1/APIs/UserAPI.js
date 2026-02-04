//Create USER API
import express from "express";
//create mini-express (Seperate Route) app
export const userApp = express.Router();

let users = [];
//read users
userApp.get("/users",(req,res)=>{
    res.status(200).json({message:"All users",payload:users});
});
//add user
userApp.post("/users",(req,res)=>{
    let newUser = req.body;
    console.log(newUser);
    users.push(newUser);
    res.status(201).json({message:"User created succesfully"});
});
//update user
userApp.put("/users",(req,res)=>{
    let modUser = req.body;
    let userId = modUser.id;

    let userIndex = users.findIndex(us=>us.id===userId);
    if(userIndex===-1){
       return res.status(404).json({message:"User not found"});
    }

    let deletedUser = users.splice(userIndex,1,modUser);
    res.status(200).json({message: "User modified"});
})
//get user by id
userApp.get("/users/:id",(req,res)=>{
    let userId = Number(req.params.id);

    let user = users.find(userObj=>userObj.id===userId);
    if(!user) return res.status(404).json({message:"User not found"});
    res.status(200).json({message:"user",payload:user});
});
//delete user
userApp.delete("/users/:id",(req,res)=>{
    let userId = Number(req.params.id);

    let userIndex = users.findIndex(userObj=>userObj.id===userId);
    if(userIndex===-1) return res.status(404).json({message:"User not found"});

    let deletedUser = users.splice(userIndex,1);
    res.status(200).json({message:"User deleted",payload:deletedUser});
});

