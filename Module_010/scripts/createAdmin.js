
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { User } from "../models/UserSchema.js";

export const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);

        const email = "abcode1024@gmail.com";
        const password = "Admin@123456";

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            existingAdmin.role = "admin";
            await existingAdmin.save();

            console.log("Existing user promoted to admin");
        } else {
            const hashedPassword = await bcrypt.hash(password, 10);

            await User.create({
                name: "Admin",
                email,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin created successfully");
            console.log(User)
        }

    } catch (error) {
        console.log("Admin creation error:", error);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
