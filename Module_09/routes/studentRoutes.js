import express from "express";
import mongoose from "mongoose";
import Student from "../models/studentSchema.js";
export const studentRoutes  = ()=>{

    const router = express.Router();
    
    router.post("/create", async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.json({
      success: true,
      message: "Student created successfully",
      data: student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    res.status(500).json({
        success: false,
      message: "Intenal Server error"
    });
}
});

router.get("/All", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
} catch (error) {
    res.status(500).json({
        success: false,
        message: "Internal Server error"
    });
}
});

router.get("/:id", async (req, res) => {
  try {

    const student = await Student.findById(req.params.id);

    if (!student) {
        return res.status(404).json({
        success: false,
        message: "Student not found"
    });
    }
    
    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
        overwrite: true
    }
);

if (!student) {
      return res.status(404).json({
          success: false,
          message: "Student not found"
        });
    }
    
    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
          success: false,
          message: "Student not found"
        });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: student
    });
} catch (error) {
    res.status(500).json({
        success: false,
        message: "Server error"
    });
}
});

return router

}