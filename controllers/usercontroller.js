let Users = require('../models/usermodel')
const bcrypt = require('bcrypt')
const jwt=require('jsonwebtoken')
const sendemail = require('../utils/gmail')
let signup = async(req,res)=>{
   const{username,password,email,role}=req.body
//c1-verify if user is providing all the details or not??
    if(!username || !password || !email || !role){
      return res.json({message:"missing required fields"})
    }
//c2-check if user is already exist or not??
     let userfound=await Users.findOne({username})    
     if(userfound){
      return res.json({message:"user already exist"})
     }
//T-hash the pasword before storing in db
     let hashedpassword=await bcrypt.hash(password,10,)

      await Users.create({username,password:hashedpassword,email,role})  

      res.json({message:"user registered successfully"})
      sendemail(email,username);
}


let signin = async(req,res)=>{
const{email,password}=req.body
//c1
if(!email || !password){
return res.json({message:"missing required fields"})
}
//c2-check the email is correct or not
let userfound=await Users.findOne({email})
if(!userfound){
   return res.json({message:"email is wrong"})
}
//c3-check the password is correct or not
  let ispassword=await bcrypt.compare(password,userfound.password,)
  if(!ispassword){
     return res.json({message:"password is wrong"})
  }
  let token=await  jwt.sign({useremail:email,role:userfound.role,aud:'sece backend'},
   process.env.JWTSECRET,
   {expiresIn:'10d'}
  )

  res.json({message:"Login successfull",token})
}

module.exports={signup,signin}