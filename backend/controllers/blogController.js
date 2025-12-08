const Blog = require("../models/Blog");

exports.createBlog = async (req, res) => {
  try {
    const { title, slug, category, author, publishDate, shortDesc, content } =
      req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, error: "Image is required" });
    }

    const blog = new Blog({
      title,
      slug,
      category,
      author,
      publishDate,
      shortDesc,
      content,
      image: req.file.path, // Cloudinary URL
    });

    await blog.save();

    res.json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


exports.getBlogsByCategory = async (req, res) => {
  try {
    const blogs = await Blog.find({ category: req.params.category });
    res.json({ success: true, blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json({ success: true, blogs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getSingleBlog = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ success: false, error: "Blog not found" });

    res.json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    let updateData = { ...req.body };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({ success: true, updatedBlog });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Blog deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
