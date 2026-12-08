
import { User } from "../models/UserSchema.js";
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import 'dotenv/config'


export const UserLogin = ()=>{

    
    const router = express.Router();
    
    router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const student = await User.findOne({
            email: email.toLowerCase().trim()
        }).select("+password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }
        
        const isPasswordMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }
        
        const token = jwt.sign(
            {
                id: student._id,
                email: student.email,
                role: student.role
            },
            process.env.TOKEN_SECRET,
            {
                expiresIn: "1d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: {
                id: student._id,
                name: student.name,
                email: student.email,
                address: student.address,
                role: student.role
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

return router

}