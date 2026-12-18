import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import {User,Product} from './models.js'
import {products} from './seed-products.js'
if(!process.env.MONGODB_URI||!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD||process.env.ADMIN_PASSWORD.length<12){console.error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD (minimum 12 characters)');process.exit(1)}
await mongoose.connect(process.env.MONGODB_URI)
const email=process.env.ADMIN_EMAIL.trim().toLowerCase()
if(!await User.exists({email})) await User.create({name:'Store Admin',email,passwordHash:await bcrypt.hash(process.env.ADMIN_PASSWORD,12),role:'admin'})
if(await Product.countDocuments()===0) await Product.insertMany(products.map(({isNew, ...p}) => ({...p, newArrival: isNew})))
console.log('Seed complete. Existing admin and products were not overwritten.')
await mongoose.disconnect()
