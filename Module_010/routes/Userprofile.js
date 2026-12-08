
import express from "express";
import { User } from "../models/UserSchema.js";
import { authMiddleware } from "../Middleware/Authentication.js";
export const UserProfile = ()=>{

    
    const router = express.Router();
    
    router.get("/profile", authMiddleware, async (req, res) => {
    try {
        const student = await User.findById(req.user.id);
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "student is under controll",
            data: student
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

return router;

}