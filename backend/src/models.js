import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},passwordHash:{type:String,required:true,select:false},role:{type:String,enum:['admin','customer'],default:'customer'},phone:String,address:String,city:String,state:String,pincode:String},{timestamps:true})
const productSchema = new mongoose.Schema({id:{type:Number,unique:true,required:true},name:{type:String,required:true},category:String,categorySlug:String,price:{type:Number,required:true,min:0},originalPrice:Number,stock:{type:Number,default:0,min:0},sku:String,description:String,images:[String],features:[String],specs:mongoose.Schema.Types.Mixed,rating:Number,reviewCount:Number,bestseller:Boolean,newArrival:Boolean},{timestamps:true})
const orderSchema = new mongoose.Schema({id:{type:String,unique:true,required:true},user:{type:mongoose.Schema.Types.ObjectId,ref:'User'},customer:{type:mongoose.Schema.Types.Mixed,required:true},items:[mongoose.Schema.Types.Mixed],totals:mongoose.Schema.Types.Mixed,payment:String,note:String,status:{type:String,default:'pending'},createdAt:{type:Date,default:Date.now}},{versionKey:false})
const productImageSchema = new mongoose.Schema({data:{type:Buffer,required:true},contentType:{type:String,required:true}},{timestamps:true})
export const ProductImage=mongoose.model('ProductImage',productImageSchema)
export const User=mongoose.model('User',userSchema)
export const Product=mongoose.model('Product',productSchema)
export const Order=mongoose.model('Order',orderSchema)
export function publicUser(u){return {id:String(u._id),name:u.name,email:u.email,role:u.role,phone:u.phone||'',address:u.address||'',city:u.city||'',state:u.state||'',pincode:u.pincode||''}}
