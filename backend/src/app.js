import express from 'express'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import { User, Product, ProductImage, Order, publicUser } from './models.js'
import { imageType } from './image-validation.js'
import mongoose from 'mongoose'
const app=express()
app.disable('x-powered-by'); app.use(helmet()); app.use(express.json({limit:'100kb'})); app.use(cookieParser())
// A Vercel rewrite may change Host; do not trust forwarded host headers.
const allowedOrigins = new Set([
  'https://parvati-satish.vercel.app',
  ...(process.env.ALLOWED_ORIGINS || '').split(',').map(value => value.trim()).filter(Boolean),
])
app.use((req, res, next) => {
  const origin = req.get('origin')
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method) || !origin) return next()
  try {
    const parsed = new URL(origin)
    // Reject malformed origins, paths and credentials.
    if (['http:', 'https:'].includes(parsed.protocol) && parsed.origin === origin &&
        (parsed.host === req.get('host') || allowedOrigins.has(origin))) return next()
  } catch { /* Invalid Origin values are rejected below. */ }
  return res.status(403).json({ error: 'Invalid origin' })
})
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next)
const session=wrap(async(req,res,next)=>{try {const token=req.cookies.session;if(token){const data=jwt.verify(token,process.env.JWT_SECRET);req.user=await User.findById(data.sub)}}catch{} next()})
const required=(req,res,next)=>req.user?next():res.status(401).json({error:'Please sign in'})
const admin=(req,res,next)=>req.user?.role==='admin'?next():res.status(403).json({error:'Admin access required'})
const authLimit=rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:true,legacyHeaders:false})
const setSession=(res,u)=>res.cookie('session',jwt.sign({sub:String(u._id)},process.env.JWT_SECRET,{expiresIn:'7d'}),{httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',maxAge:7*86400000,path:'/'})
const cleanEmail=v=>String(v||'').trim().toLowerCase()
app.get('/api/health',(req,res)=>res.json({ok:true}))
app.post('/api/auth/register',authLimit,wrap(async(req,res)=>{const {name,password,phone=''}=req.body,email=cleanEmail(req.body.email);if(!String(name||'').trim()||!/^\S+@\S+\.\S+$/.test(email)||typeof password!=='string'||password.length<8||password.length>128)return res.status(400).json({error:'Enter a name, valid email and password of at least 8 characters'});if(await User.exists({email}))return res.status(409).json({error:'Account already exists'});const u=await User.create({name,email,phone,passwordHash:await bcrypt.hash(password,12)});setSession(res,u);res.status(201).json({user:publicUser(u)})}))
app.post('/api/auth/login',authLimit,wrap(async(req,res)=>{const u=await User.findOne({email:cleanEmail(req.body.email)}).select('+passwordHash');if(!u||!await bcrypt.compare(String(req.body.password||''),u.passwordHash))return res.status(401).json({error:'Invalid email or password'});setSession(res,u);res.json({user:publicUser(u)})}))
app.post('/api/auth/logout',(req,res)=>{res.clearCookie('session',{path:'/'});res.json({ok:true})})
app.use(session)
app.get('/api/auth/me',(req,res)=>res.json({user:req.user?publicUser(req.user):null}))
app.patch('/api/auth/me',required,wrap(async(req,res)=>{for(const k of ['name','phone','address','city','state','pincode']) if(typeof req.body[k]==='string')req.user[k]=req.body[k].trim().slice(0,300);await req.user.save();res.json({user:publicUser(req.user)})}))
const productView = p => { const obj = p.toObject ? p.toObject() : p; return { ...obj, isNew: !!obj.newArrival } }
// Store uploaded images in MongoDB, not on ephemeral application-server disk.
app.post('/api/product-images', required, admin, express.raw({type: ['image/jpeg', 'image/png', 'image/webp'], limit: '2mb'}), wrap(async (req, res) => {
  const type = imageType(req.body)
  if (!type || type !== req.get('content-type')) return res.status(400).json({error: 'Choose a valid JPEG, PNG or WebP image'})
  const image = await ProductImage.create({data: req.body, contentType: type})
  res.status(201).json({url: `/api/product-images/${image.id}`})
}))
app.get('/api/product-images/:id', wrap(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404)
  const image = await ProductImage.findById(req.params.id).lean()
  if (!image) return res.sendStatus(404)
  res.set('Cache-Control', 'public, max-age=31536000, immutable')
  res.type(image.contentType).send(Buffer.isBuffer(image.data) ? image.data : image.data.buffer)
}))
app.get('/api/products',wrap(async(req,res)=>res.json((await Product.find().lean()).map(productView))))
const productData=b=>({...Object.fromEntries(['name','category','categorySlug','price','originalPrice','stock','sku','description','images','features','specs','rating','reviewCount','bestseller'].filter(k=>b[k]!==undefined).map(k=>[k,b[k]])),...(b.isNew===undefined?{}:{newArrival:!!b.isNew})})
app.post('/api/products',required,admin,wrap(async(req,res)=>{const last=await Product.findOne().sort({id:-1}).lean();const p=await Product.create({...productData(req.body),id:(last?.id||0)+1,sku:`PE-${randomUUID().toUpperCase()}`});res.status(201).json(productView(p))}))
app.patch('/api/products/:id',required,admin,wrap(async(req,res)=>{const p=await Product.findOneAndUpdate({id:Number(req.params.id)},productData(req.body),{new:true,runValidators:true});if(!p)return res.status(404).json({error:'Product not found'});res.json(productView(p))}))
app.delete('/api/products/:id',required,admin,wrap(async(req,res)=>{await Product.deleteOne({id:Number(req.params.id)});res.json({ok:true})}))
app.get('/api/orders',required,wrap(async(req,res)=>{const query=req.user.role==='admin'?{}:{user:req.user._id};res.json(await Order.find(query).sort({createdAt:-1}).lean())}))
app.post('/api/orders',wrap(async(req,res)=>{const {customer,items,payment,note}=req.body;if(!customer||!Array.isArray(items)||!items.length||items.length>100)return res.status(400).json({error:'Invalid order'});if(!['cod','whatsapp'].includes(payment))return res.status(400).json({error:'Online payments are not enabled'});if(!String(customer.name||'').trim()||!/^\d{10}$/.test(String(customer.phone||''))||!String(customer.address||'').trim()||!String(customer.city||'').trim()||!String(customer.state||'').trim()||!/^\d{6}$/.test(String(customer.pincode||'')))return res.status(400).json({error:'Invalid delivery details'});const ids=items.map(i=>Number(i.id));if(new Set(ids).size!==ids.length)return res.status(400).json({error:'Duplicate products'});const products=await Product.find({id:{$in:ids}}).lean();const lines=[];for(const i of items){const p=products.find(x=>x.id===Number(i.id));if(!p||!Number.isInteger(i.quantity)||i.quantity<1||i.quantity>p.stock)return res.status(400).json({error:'Item unavailable or quantity exceeds stock'});lines.push({id:p.id,name:p.name,price:p.price,quantity:i.quantity,image:p.images?.[0]})}const subtotal=lines.reduce((a,i)=>a+i.price*i.quantity,0),shipping=subtotal>=999?0:79;const o=await Order.create({id:`PE-${randomUUID()}`,user:req.user?._id,customer:Object.fromEntries(['name','phone','email','address','city','state','pincode'].map(k=>[k,String(customer[k]||'').slice(0,300)])),items:lines,totals:{subtotal,shipping,total:subtotal+shipping},payment,note:String(note||'').slice(0,1000)});res.status(201).json(o)}))
app.patch('/api/orders/:id',required,admin,wrap(async(req,res)=>{if(!['pending','confirmed','packed','shipped','delivered','cancelled'].includes(req.body.status))return res.status(400).json({error:'Invalid status'});const o=await Order.findOneAndUpdate({id:req.params.id},{status:req.body.status},{new:true});if(!o)return res.status(404).json({error:'Order not found'});res.json(o)}))
app.get('/api/customers',required,admin,wrap(async(req,res)=>{const orders=await Order.find().lean();const map=new Map();for(const o of orders){const k=o.customer.email?.toLowerCase()||o.customer.phone;if(!k)continue;const c=map.get(k)||{...o.customer,id:k,orders:0,spent:0,joined:o.createdAt};c.orders++;c.spent+=o.totals.total;map.set(k,c)}res.json([...map.values()])}))
app.use((err,req,res,next)=>{if(err.type==='entity.too.large')return res.status(413).json({error:'Image must be 2 MB or smaller'});console.error(err);res.status(err.code===11000?409:err.name==='ValidationError'?400:500).json({error:err.code===11000?'Record already exists':err.name==='ValidationError'?'Invalid input':'Server error'})})
export default app
