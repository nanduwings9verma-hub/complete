// controllers/pageController.js
const Page = require("../models/Page");

exports.createPage = async (req, res) => {
  try {
    const { name, slug, title } = req.body;
    const page = await Page.create({ name, slug, title });
    res.status(201).json(page);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ FIXED: get page by slug with sections populated and sorted by 'order'
// controllers/pageController.js
exports.getPageBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const page = await Page.findOne({ slug }).populate({
      path: "sections",
      options: { sort: { order: 1 } },
    });

    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    res.status(200).json(page); // <-- page + populated sections
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

exports.getAllPages = async (req, res) => {
  try {
    const pages = await Page.find().populate({
      path: "sections",
      options: { sort: { order: 1 } },
    });
    res.json(pages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updatePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(page);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deletePage = async (req, res) => {
  try {
    await Page.findByIdAndDelete(req.params.id);
    res.json({ message: "Page deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET PAGE BY ID (populate sections sorted by 'order')
exports.getPageById = async (req, res) => {
  try {
    const { id } = req.params;
    const page = await Page.findById(id).populate({
      path: "sections",
      options: { sort: { order: 1 } },
    });

    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    res.status(200).json(page);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
