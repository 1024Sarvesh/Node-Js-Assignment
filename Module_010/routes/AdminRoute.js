import express from "express";
import { User } from "../models/UserSchema.js";
import { authorizeRoles } from "../Middleware/roleMiddleware.js";
import { authMiddleware } from "../Middleware/Authentication.js";

export const AdminRoutes = () => {


    const router = express.Router();

    router.get(
        "/students",
        authMiddleware,
        authorizeRoles("admin"),
        async (req, res) => {
            try {
                const students = await User.find({ role: "admin" })
                    .select("-password")
                    .sort({ createdAt: -1 });

                return res.status(200).json({
                    success: true,
                    message: "Students fetched successfully",
                    total: students.length,
                    data: students
                });
            } catch (error) {
                console.log("Admin Error:", error);

                return res.status(500).json({
                    success: false,
                    message: "Internal server error"
                });
            }
        }
    );

    return router;
}