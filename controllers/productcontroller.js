const product = require('../models/productmodel')

//create operations 
let createproducts = async(req,res)=>{
   try{
    await product.create(req.body);
    res.status(201).json({msg:'product inserted to database successfully 🟢'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

let bulkproducts = async(req,res)=>{
   try{
    await product.insertMany(req.body);
    res.status(201).json({msg:'product inserted to database successfully 🟢'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

//read operations 
let fetchproductsbylimit = async(req,res)=>{
   try{
    let query = req.query.maxlimit;
    let productid = await product.find().limit(query)
    res.status(200).json(productid);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

let fetchproduct = async(req,res)=>{
   try{
    let query = req.query.pid;
    let productid = await product.findById(query)
    res.status(200).json(productid);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

let fetchallproducts = async(req,res)=>{
   try{
    let fetchedproducts = await product.find()
    res.status(200).json(fetchedproducts);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

//update operations
let updateproduct = async(req,res)=>{
   try{
    let query = req.params.pid;
    let text=req.body;
    await product.findByIdAndUpdate(query,text)
    res.status(201).json({msg:'details updated with the product successfully'})
       }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
} 

let deleteproduct = async(req,res)=>{
   try{
    let query = req.params.pid;
    await product.findByIdAndDelete(query)
    res.status(201).json({msg:'product deleted successfully'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

module.exports={createproducts,bulkproducts,fetchallproducts,fetchproduct,fetchproductsbylimit,updateproduct,deleteproduct}

