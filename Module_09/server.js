import express from 'express'
import 'dotenv/config'
import ConnectDb from './config/db.js'

import { studentRoutes } from './routes/studentRoutes.js'
import { productRoutes } from './routes/productRoutes.js'
const app = express()

app.use(express.json())

app.use("/students", studentRoutes());
app.use("/products", productRoutes());

ConnectDb()

const HostName = "127.0.0.1";
const PORT = process.env.PORT

app.listen(PORT,HostName,()=>{
    console.log(`server started on ${HostName}:${PORT} port succesfuly`)
})