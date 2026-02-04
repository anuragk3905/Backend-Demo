import express from 'express';
import { ProductModel } from '../models/ProductModel.js';
export const productApp = express.Router();

//PRODUCT API ROUTES

// Create product
productApp.post('/products',async(req,res)=>{
    let newProduct = req.body;
    let newProductDoc = new ProductModel(newProduct)
    await newProductDoc.save()
    res.status(201).json({message : "Product added"})
})

// Read products
productApp.get('/products',async(req,res)=>{
    let products = await ProductModel.find()
    res.status(200).json({message : "products", payload : products})
})

// Read products by ObjectID 
productApp.get('/products/:id',async(req,res)=>{
    let productId = req.params.id
    let productObj = await ProductModel.findById(productId)
    res.status(200).json({message : "product", payload : productObj})
})

// Update product
productApp.put('/products/:id',async(req,res)=>{
    let productId = req.params.id
    let modifiedProduct = req.body
    let latestProduct = await ProductModel.findByIdAndUpdate(productId, {$set : {...modifiedProduct}}, {new : true, runValidators : true})
    res.status(200).json({message : "Product modified", payload : latestProduct})
})




