
import express from "express";
import bcrypt from "bcrypt";
import { User } from "../models/UserSchema.js";
import { authMiddleware } from "../Middleware/Authentication.js";

export const ChangePassword = () => {

    const router = express.Router();

    router.put("/changePass", authMiddleware, async (req, res) => {
        try {
            const { oldPassword, newPassword, confirmPassword } = req.body;

            if (!oldPassword || !newPassword || !confirmPassword) {
                return res.status(400).json({
                    success: false,
                    message: "All password fields are required"
                });
            }

            if (newPassword.length < 6) {
                return res.status(400).json({
                    success: false,
                    message: "New password must be at least 6 characters"
                });
            }

            if (newPassword !== confirmPassword) {
                return res.status(400).json({
                    success: false,
                    message: "New password and confirm password do not match"
                });
            }

            const user = await User.findById(req.user.id).select("+password");

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            const isMatch = await bcrypt.compare(
                oldPassword,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Current password is incorrect"
                });
            }

            const isSamePassword = await bcrypt.compare(
                newPassword,
                user.password
            );

            if (isSamePassword) {
                return res.status(400).json({
                    success: false,
                    message: "New password must be different"
                });
            }

            user.password = await bcrypt.hash(newPassword, 10);

            await user.save();

            return res.status(200).json({
                success: true,
                message: "Password changed successfully"
            });

        } catch (error) {
            console.error("Change Password Error:", error);

            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    });

    return router;
};
