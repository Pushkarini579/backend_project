const enquiryModel=require("../../models/enquiry.model");
let enquiryInsert=(req,res)=>{
    let {name,email,phone,message}=req.body;
    let enquiry=new enquiryModel({
        name,
        email,
        phone,
        message
    });
    enquiry.save().then(()=>{
        res.send({message:"enquiry inserted"});
    }).catch((err)=>{
        res.send({status :1, message:"something went wrong",error:err});
    });
}
let enquiryList=async(req,res)=>{
    let enquiry=await enquiryModel.find();
    res.send({status:1,enquiryList:enquiry});
}
let enquiryDelete=async(req,res)=>{
    let enqId=req.params.id;
    let enquiry=await enquiryModel.deleteOne({_id:enqId});
    res.send({status:1,message:"enquiry deleted"});
}
let enquirySingleRow=async(req,res)=>{
    let enId=req.params.id;
    let enquiry=await enquiryModel.findOne({_id:enId});
    res.send({status:1,enquiry});
}
let  enquiryUpdate=async(req,res)=>{
    let enId=req.params.id;
    let {name,email,phone,message}=req.body;
    let enquiry=await enquiryModel.updateOne({_id:enId},{$set:{name,email,phone,message}});
    res.send({status:1,message:"enquiry updated"});
}
module.exports={enquiryInsert,enquiryList,enquiryDelete,enquirySingleRow,enquiryUpdate};