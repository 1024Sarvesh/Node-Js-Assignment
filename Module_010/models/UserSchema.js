import mongoose, { model } from "mongoose";

const { Schema } = mongoose

const StudentSchema = new Schema({
    name: {
        type: String,
        required: [true, "Student name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email"
        ]
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long'],
        select: false,
    },
    address: {
        type: String,
        trim: true,
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    }


},
    {
        timestamps: true
    }
)

export const User = new model("StudentSchema", StudentSchema)