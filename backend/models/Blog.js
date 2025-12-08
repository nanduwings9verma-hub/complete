const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    author: { type: String, default: "Admin" },
    publishDate: { type: String, required: true },
    shortDesc: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, required: true }, // Cloudinary URL
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);
