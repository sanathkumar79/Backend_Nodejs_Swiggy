
const Vendor=require('../models/Vendor');
const jwt=require('jsonwebtoken');
const bcrypt=require("bcryptjs");
const vendor = require('../models/Vendor');
const dotEnv=require("dotenv")

dotEnv.config();

const secretkey=process.env.name;



const vendorRegister=async(req,res)=>{
    const{username,email,password}=req.body;


    try{

        const vendorEmail=await Vendor.findOne({email})
        if(vendorEmail){
            return res.status(400).json("Email was Already Taken");
        }
        const hashedpassword=await bcrypt.hash(password,10);

        const newVendor =new Vendor({
            username,email,password:hashedpassword
        });

        await newVendor.save();
        res.status(200).json({message:"Vendor Registerd Sucessfull"});
        }
    catch(err){
 console.log(err);
    }



}

const vendorLogin=async(req,res)=>{
    const {email,password}=req.body;

    try{
    const vendor=await Vendor.findOne({email});
    if(!vendor || !(await bcrypt.compare(password,vendor.password))){
        return res.status(401).json({Error:"Invalid UserNAME OR password"})
    }
       const token=jwt.sign({vendorId:vendor._id},secretkey,{expiresIn:"2h"})

    res.status(200).json({SUCCESS:"Login Sucessfull",token});
    console.log(email,"This is Token",token);
 
    }
    catch(err){
    console.log(err);
    }
}

const getAllVendors=async(req,res)=>{
    try{
const vendors =await Vendor.find().populate('firm');
res.json({vendors})
    }
    catch(err){
console.log(err);

    }
}
const getVendorById=async(req,res)=>{
   const venodrId=req.params.id;
   try{
const vendor=await Vendor.findById(venodrId)

if(!vendor){
    return res.status(404).json({error:"Vendor Not found"})
}
res.status(200).json({vendor});
   }
   catch(err){
console.log(err);
   }
}

module.exports ={vendorRegister,vendorLogin,getAllVendors,getVendorById};
