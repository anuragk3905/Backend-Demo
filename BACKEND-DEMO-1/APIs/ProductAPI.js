//Products API

import express from "express";
//create mini-express (Seperate Route) app
export const productApp = express.Router();

let products = [];
//read products
productApp.get("/products",(req,res)=>{
    res.status(200).json({message:"All products",payload:products});
});
//get product by id
productApp.get("/product-id/:id",(req,res)=>{
    let productId = Number(req.params.id);

    let product = products.find(prodObj=>prodObj.productId===productId);
    if(!product) return res.status(404).json({message:"Product not found"});
    res.status(200).json({message:"product",payload:product});
});
//get product by brand
productApp.get("/product-brand/:brand",(req,res)=>{
    let productBrand = req.params.brand;

    let product = products.find(prodObj=>prodObj.brand===productBrand);
    if(!product) return res.status(404).json({message:"Product not found"});
    res.status(200).json({message:"product",payload:product});
});
//add product
productApp.post("/products",(req,res)=>{
    let newProduct = req.body;
    console.log(newProduct);
    products.push(newProduct);
    res.status(201).json({message:"Product added succesfully"});
});
//update product
productApp.put("/products/:id",(req,res)=>{
    let modProdcut = req.body;
    let productId = Number(req.params.id);

    let productIndex = products.findIndex(prod=>prod.productId===productId);
    if(productIndex===-1){
       return res.status(404).json({message:"Product not found"});
    }

    let deletedProduct = products.splice(productIndex,1,modProdcut);
    res.status(200).json({message: "Product modified"});
})
//delete product
productApp.delete("/products/:id",(req,res)=>{
    let productId = Number(req.params.id);

    let productIndex = products.findIndex(productObj=>productObj.productId===productId);
    if(productIndex===-1) return res.status(404).json({message:"Product not found"});

    let deletedProduct = products.splice(productIndex,1);
    res.status(200).json({message:"Product deleted",payload:deletedProduct});
});

