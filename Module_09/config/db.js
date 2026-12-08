import mongoose from 'mongoose'
import 'dotenv/config'

const ConnectDb = async()=>{
try {
    await mongoose.connect(process.env.DATABASE_URL)
    console.log("Database Connected Succesfuly")
} catch (error) {
    console.log(error)
    process.exit(1)
}
}

export default ConnectDb