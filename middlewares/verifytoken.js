
const Vendor=require("../models/Vendor");
const jwt=require("jsonwebtoken");
const dotEnv=require("dotenv");


dotEnv.config();
const  key=process.env.name;




const verifytoken=async(req,res,next)=>{
    const token=req.headers.token;


    if(!token){
      return  res.status(400).json({error:"Token Is Required"});
    }
    try{
const decoded=jwt.verify(token,key)

const vendor= await  Vendor.findById(decoded.vendorId);
if(!vendor){
  return res.status(404).json({error:"Vendor Not Found"})
}
req.vendorId=vendor._id;
next();
    }
    catch(err){
console.log(err);
 return res.status(500).json({error:"Invalid Token"})
    }
}

module.exports= verifytoken;