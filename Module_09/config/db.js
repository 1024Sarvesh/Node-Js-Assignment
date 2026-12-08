import mongoose from 'mongoose'
import 'dotenv/config'

const ConnectDb = ()=>{
try {
     mongoose.connect(process.env.DATABASE_URL)
    console.log("Database Connected Succesfuly")
} catch (error) {
    console.log(error)
    process.exit(1)
}
}

export default ConnectDb