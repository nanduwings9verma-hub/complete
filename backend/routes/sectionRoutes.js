const express = require("express");
const router = express.Router();
const sectionController = require("../controllers/sectionController");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");
const Section = require("../models/Section");
const Page = require("../models/Page");

// Cloudinary Storage
const storage = new CloudinaryStorage({
cloudinary,
params: {
folder: "sections",
allowed_formats: ["jpg", "jpeg", "png", "webp"],
},
});

const parser = multer({ storage });

// ------------------ CREATE SECTION ------------------
router.post(
"/create",
parser.fields([
{ name: "image", maxCount: 1 },
{ name: "backgroundImage", maxCount: 1 },
]),
async (req, res) => {
try {
const { pageId, heading, title, content, blog } = req.body;


  if (!pageId) {
    return res.status(400).json({ message: "pageId is required" });
  }

  const image = req.files.image ? req.files.image[0].path : null;
  const backgroundImage = req.files.backgroundImage
    ? req.files.backgroundImage[0].path
    : null;

  const newSection = new Section({
    pageId,
    heading,
    title,
    content,
    blog,
    image,
    backgroundImage,
  });

  const savedSection = await newSection.save();
  res.status(201).json(savedSection);
} catch (error) {
  console.error("Section Create Error:", error);
  res.status(500).json({ message: error.message });
}


}
);

// ------------------ GET SECTION BY ID ------------------
router.get("/id/:id", async (req, res) => {
try {
const section = await Section.findById(req.params.id);
if (!section) return res.status(404).json({ message: "Section not found" });
res.json(section);
} catch (err) {
res.status(500).json({ message: err.message });
}
});

// ------------------ GET SECTIONS BY PAGE ------------------
router.get("/page/:pageId", async (req, res) => {
try {
const sections = await Section.find({ pageId: req.params.pageId });
res.json(sections);
} catch (err) {
res.status(500).json({ message: err.message });
}
});

// ------------------ UPDATE SECTION ------------------
router.put(
"/update/:id",
parser.fields([
{ name: "image", maxCount: 1 },
{ name: "backgroundImage", maxCount: 1 },
]),
sectionController.updateSection
);

// ------------------ DELETE SECTION ------------------
router.delete("/delete/:id", sectionController.deleteSection);

module.exports = router;
