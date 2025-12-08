const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// Cloudinary Storage for Blogs
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "blogs",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const parser = multer({ storage });

// Create blog
router.post("/create", parser.single("image"), blogController.createBlog);

// Get all blogs
router.get("/", blogController.getAllBlogs);

// Get blogs by category
router.get("/category/:category", blogController.getBlogsByCategory);

// Get single blog by slug
router.get("/:slug", blogController.getSingleBlog);

// Update blog (❗ Use parser here ❗)
router.put("/update/:id", parser.single("image"), blogController.updateBlog);

// Delete blog
router.delete("/:id", blogController.deleteBlog);

module.exports = router;
