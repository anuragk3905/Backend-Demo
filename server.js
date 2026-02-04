import express from "express";
import { userApp } from "./APIs/UserAPI.js";
import { productApp } from "./APIs/ProductAPI.js";
import { connect } from "mongoose";
import cookieParser from "cookie-parser";
const app = express();
//Assign port
const port = 3000;

//connect to db server
async function connectDB(){
    try{
        await connect('mongodb://localhost:27017/anuragdb2')
        console.log("DB Connection Success")

        app.listen(port,()=>{console.log(`Server running on port ${port}.`);})
    }catch(err){
        console.log("Error in DB connection: ",err)
    }
}

connectDB();

//body parser middleware
app.use(express.json());

//add cookieParser middleware
app.use(cookieParser());

app.use("/user-api",userApp);
app.use("/product-api",productApp);

//error handling middleware
app.use((err,req,res,next)=>{
    res.status(500).json({message : "error", reason : err.message})
})