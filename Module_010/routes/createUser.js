
import { User } from "../models/UserSchema.js";
import express from "express";
import bcrypt from "bcrypt";


export const UserAuth = ()=>{

    const router = express.Router();
    
    router.post("/create", async (req, res) => {
    try {
        const { name, email, password, address } = req.body;
        
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }
        
        const existingUser = await User.findOne({ email });
        
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);

        const newStudent = await User.create({
            name,
            email,
            password: hashedPassword,
            address,
        });

        return res.status(201).json({
            success: true,
            message: "Student registered successfully",
            data: {
                id: newStudent._id,
                name: newStudent.name,
                email: newStudent.email,
                address: newStudent.address,
                createdAt: newStudent.createdAt
            }
        });
        
    } catch (error) {
        console.error("Registration Error:", error);
        
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }
        
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
});
return router



}



