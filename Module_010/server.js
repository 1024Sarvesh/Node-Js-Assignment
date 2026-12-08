import express from 'express'
import 'dotenv/config'
import ConnectDb from './config/db.js'
import { UserAuth } from './routes/createUser.js'
import { UserLogin } from './routes/UserLogin.js'
import { UserProfile } from './routes/Userprofile.js'
import { AdminRoutes } from './routes/AdminRoute.js'
import { NormalUserRoutes } from './routes/NormalUser.js'
import { ChangePassword } from './routes/changePass.js'

const app = express()

app.use(express.json())

app.use("/Student", UserAuth());
app.use("/Student", UserLogin());
app.use("/Student", UserProfile());
app.use("/Student", ChangePassword());

app.use("/Admin", AdminRoutes());
app.use("/User", NormalUserRoutes());



ConnectDb()

const PORT = process.env.PORT
const HostName = "127.0.0.1"



app.listen(PORT,HostName,()=>{
    console.log(`server started on ${HostName}:${PORT} port succesfully`);
    
})