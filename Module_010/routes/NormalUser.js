import express from "express";
import { authorizeRoles } from "../Middleware/roleMiddleware.js";
import { authMiddleware } from "../Middleware/Authentication.js";

export const NormalUserRoutes  = ()=>{

    
    const router = express.Router();
    
    router.get(
        "/dashboard",
        authMiddleware,
    authorizeRoles("user"),
    async (req, res) => {
        try {
            return res.status(200).json({
                success: true,
                message: "Welcome to User Dashboard",
                data: {
                    id: req.user.id,
                    email: req.user.email,
                    role: req.user.role
                }
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    }
);

return router;
}