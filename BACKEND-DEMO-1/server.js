import express from "express";
import { userApp } from "./APIs/UserAPI.js";
import { productApp } from "./APIs/ProductAPI.js";

const app = express();
//assign port
const port = 3000;
app.use(express.json());

// Create a custom middleware

// function middleware1(req,res,next){
//     console.log("Middleware1 executed");
//     // res.json({message:"Response from Middleware"});
//     next();
// }

// app.use(middleware1);

//to handle user routes
app.use("/user-api",userApp);
app.use("/product-api",productApp);

app.listen(port, ()=>{
    console.log(`Server running on port ${port}.`);
})