const path = require('path');
const Product = require("../models/Product");
const Firm = require("../models/Firm"); // Assuming you forgot to import this
const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

const addProduct = async (req, res) => {
  try {
    const { productName, price, category, bestSeller, description } = req.body;
    const image = req.file ? req.file.filename : undefined;

    const firmId = req.params.firmId;
    const firm = await Firm.findById(firmId);

    if (!firm) {
      return res.status(404).json({ error: "No firm Found" });
    }

    const product = new Product({
      productName,
      price,
      category,
      bestSeller,
      description,
      image,
      firm: firm._id
    });

    const savedProduct = await product.save();
    firm.products.push(savedProduct);
    await firm.save();

    res.status(200).json(savedProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getProductByFirm =async(req,res)=>{
  try{
const firmId=req.params.firmId;
const firm=await Firm.findById(firmId);
if(!firm){
  return res.status(404).json({error:"No firm found"});
}
const restaurantName=firm.firmname;

const products= await Product.find({firm:firmId});

res.status(200).json({restaurantName, products});
  }
  catch(err){
console.log(err);
  }
}
const deleteProductById=async(req,res)=>{
  try{
const productId=req.params.productId;
const deletedProduct=await Product.findByIdAndDelete(productId);
if(!deletedProduct){
  return res.status(400).json({error:"No Product found"});
}
  }
  catch(err){
 console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
module.exports = { addProduct: [upload.single('image'), addProduct],getProductByFirm,deleteProductById};