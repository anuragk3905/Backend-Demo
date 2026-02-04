import express from "express";
import { UserModel } from "../models/UserModel.js";
export const userApp = express.Router();
import {hash,compare} from "bcryptjs";
import jwt from "jsonwebtoken";
import { verifyToken } from "../middlewares/verifyToken.js";

//USER API ROUTES

//Create User
userApp.post('/users',async(req,res)=>{
    //get new user from req
    let newUser = req.body;
    //hash the password
    let hashedPassword = await hash(newUser.password, 12)
    //replace plain password with hashed password
    newUser.password = hashedPassword
    //create new user document
    let newUserDoc = new UserModel(newUser)
    //save in db
    await newUserDoc.save()
    //send res
    res.status(201).json({message : "User Created"})
})

//User authentication(login) route
userApp.post('/auth', async(req,res)=>{
    //get user cred obj
    let userCred = req.body;
    //check for username
    let userofDB = await UserModel.findOne({username : userCred.username})
    //if user not found
    if(userofDB === null){
        return res.status(404).json({message : "Invalid username"})
    }
    //compare passwords
    let status = await compare(userCred.password, userofDB.password);
    //if passwords not matched
    if(!status){
        return res.status(404).json({message : "Invalid password"});
    }
    //create signed token
    let signedToken = jwt.sign({username : userCred.username}, 'abcdef', {expiresIn : 30});
    //save token as httpOnly cookie
    res.cookie('token', signedToken, {
        httpOnly : true, //it is httpOnly cookie
        secure : false,
        sameSite : "lax"
    })
    //send token in res
    res.status(200).json({message : "Login Success"})
})

//Read Users
userApp.get('/users',async (req,res)=>{
    let users = await UserModel.find();
    res.status(200).json({message : "users", payload : users});
})

//Read User by ObjectID
userApp.get('/users/:id',async(req,res)=>{
    //get ObjectID from url params
    let objId = req.params.id;
    //find user in DB
    let userObj = await UserModel.findById(objId)
    //send res
    res.status(200).json({message : "user", payload : userObj})
})

//Update User
userApp.put('/users/:id',async(req,res)=>{
    //get ObjectID from url params
    let objId = req.params.id;
    //get modified user from req
    let modifiedUser = req.body;
    //make update
    let latestUser = await UserModel.findByIdAndUpdate(objId, {$set:{...modifiedUser}}, {new : true, runValidators : true})
    //send res
    res.status(200).json({message : "user modified", payload : latestUser})
})

//Delete User
userApp.delete('/users/:id',async(req,res)=>{
    //get ObjectID from url params
    let objId = req.params.id;
    //delete user by id
    let deletedUser = await UserModel.findByIdAndDelete(objId)
    //send res
    res.status(200).json({message : "user removed", payload : deletedUser})
})

userApp.get('/test', verifyToken, (req,res)=>{
    res.status(200).json({message : "test route"})
})