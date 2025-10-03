
const Firm =require("../models/Firm");
const Vendor=require("../models/Vendor");
const multer=require("multer");


 const storage=multer.diskStorage({
    destination:function (req,file,cb){
        cb(null,'uploads/');
    
    },
    filename:function(req,file,cb){
        cb(null,Date.now()+ path.extname(file.originalname));
    }
 });

 const upload=multer({storage:storage});


 const  addFirm =async(req,res)=>{
   try{
 const {firmname,area,category,region,offer}=req.body;

    const image=req.file?req.file.filename:undefined;

   

 
 const vendor=await Vendor.findById(req.vendorId);
if(!vendor)
{
    res.status(404).json({message:"Vendor Not Found"})
}
 const firm= new Firm({
    firmname,area,category,region,offer,image,vendor:vendor._id
 })

  const savedFirm= await firm.save();

  vendor.firm.push(savedFirm);

  await vendor.save();
 return res.status(200).json({message:"Firm Added Sucessfully"});
   }
   catch(err){
console.error(err);
res.status(500).json({message:"Internal Server Error"});
   }


}

const deleteFirmById=async(req,res)=>{
  try{
const firmId=req.params.firmId;
const deletedfirm=await Firm.findByIdAndDelete(firmId);
if(!deletedfirm){
  return res.status(400).json({error:"No Product found"});
}
  }
  catch(err){
 console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
module.exports={addFirm:[upload.single('image'),addFirm],deleteFirmById}