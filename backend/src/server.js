import 'dotenv/config'
import mongoose from 'mongoose'
import app from './app.js'
if(!process.env.MONGODB_URI || !process.env.JWT_SECRET || process.env.JWT_SECRET.length<32){console.error('Set MONGODB_URI and a JWT_SECRET of at least 32 characters');process.exit(1)}
await mongoose.connect(process.env.MONGODB_URI)
app.listen(process.env.PORT||4000,()=>console.log(`API listening on ${process.env.PORT||4000}`))
