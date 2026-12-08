import express from "express";
import mongoose from "mongoose";
import Product from "../models/productSchema.js";
import Category from "../models/categorySchema.js";

export const productRoutes  = ()=>{

    
    const router = express.Router();
    
    router.post("/categories", async (req, res) => {
  try {
      const category = await Category.create(req.body);

      res.status(201).json({
          success: true,
          message: "Category created successfully",
      data: category
    });
  } catch (error) {
    res.status(500).json({
        success:false,
        message:"Internal Server Error"
    })
}
});

router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find();

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server error"
    });
}
});

router.post("/", async (req, res) => {
  try {
    const { category } = req.body;
    
    if (!mongoose.isValidObjectId(category)) {
      return res.status(400).json({
          success: false,
        message: "Invalid category ID"
      });
    }
    
    const categoryExists = await Category.findById(category);
    
    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
    });
}

const product = await Product.create(req.body);
await product.populate("category");

res.status(201).json({
    success: true,
    message: "Product created successfully",
    data: product
});
} catch (error) {
    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
}
});

router.get("/", async (req, res) => {
  try {
      const products = await Product.find().populate(
      "category",
      "name description"
    );

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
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