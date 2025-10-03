/*

const mongoose=require('mongoose');
const FirmSchema=new mongoose.Schema({
firmname:{
    type:String,
    required:true,
    unique:true
},
area:{
    type:String,
    required:true
},
category:{
    type:[{
        type:String,
        enum:["veg","non-veg"]
    }]
},
region:{
    type:[
        {
            type:String,
            enum:["south-indian","north-indian","chinese","bakery"]
        }
    ]
},
offer:{
    type:String
},
image:{
    type:String
},
vendor:[{

    type:mongoose.Schema.Types.ObjectId,
    ref:"vendor"
}]
})
const Firm=mongoose.model("Firm",FirmSchema);
module.exports=Firm;
*/
///AI code//

const mongoose=require('mongoose');
const FirmSchema=new mongoose.Schema({
firmname:{
    type:String,
    required:true,
    unique:true
},
area:{
    type:String,
    required:true
},
category:{
    type:[{
        type:String,
        enum:["veg","non-veg"]
    }]
},
region:{
    type:[
        {
            type:String,
            enum:["south-indian","north-indian","chinese","bakery"]
        }
    ]
},
offer:{
    type:String
},
image:{
    type:String
},
vendor:[{

    type:mongoose.Schema.Types.ObjectId,
    ref:"vendor"
}],
products:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Product"
        }
    ]
})
const Firm=mongoose.model("Firm",FirmSchema);
module.exports=Firm;



