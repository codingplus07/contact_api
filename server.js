import express from 'express'
import mongoose from 'mongoose'
import bodyParser from 'express'
import {register} from './Controllers/user.js'
import userRouter from "./Routes/user.js"
import contactRouter from "./Routes/contact.js"
import { config } from 'dotenv'

const app = express();
app.use(bodyParser.json());

//dot env setup
config({path:".env"})

//user router
app.use('/api/user',userRouter);

// contact router

app.use('/api/contact',contactRouter)

//Home Route

app.get("/",(req,res)=>{
    res.json({message:"this is home route"})
    
})

//User Routes




mongoose.connect(process.env.MONGO_URI,{
    dbName:"NodeJs_Mastery_Course",
}).then(()=>console.log("MongoDb Connected successfully")).catch((err)=>console.log(err));

const port = process.env.PORT;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})