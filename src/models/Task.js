const mongoose=require("mongoose");
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},title:{type:String,required:[true,"Task title is required."],trim:true,maxlength:[100,"Title cannot exceed 100 characters."]},description:{type:String,default:"",trim:true,maxlength:1000},isCompleted:{type:Boolean,default:false},dueDate:{type:Date,default:null}},{timestamps:true,versionKey:false});
schema.index({user:1,createdAt:-1});
module.exports=mongoose.model("Task",schema);
