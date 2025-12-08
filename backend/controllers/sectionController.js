const Section = require('../models/Section');
const Page = require('../models/Page');
const cloudinary = require('../config/cloudinary'); 


const uploadToCloudinary = (file, folder) => {
  return new Promise((resolve, reject) => {
    if (!file || !file.buffer) return resolve(null);

    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (err, result) => {
        if (err) return reject(err);
        resolve(result.secure_url);
      }
    );

    stream.end(file.buffer);
  });
};


// CREATE SECTION
exports.createSection = async (req, res) => {
  try {
    const { heading, title, content, blog, pageId } = req.body;

    if (!pageId) {
      return res.status(400).json({ message: "pageId is required" });
    }

    // Build new section data
    const newSectionData = {
      heading: heading || "",
      title: title || "",
      content: content || "",
      blog: blog || "",
      pageId,
    };

    // Parse subSections JSON string
    if (req.body.subSections) {
      newSectionData.subSections = JSON.parse(req.body.subSections);
    }

    // Upload image (if any)
    if (req.files?.image && req.files.image[0]) {
      // multer-storage-cloudinary will already upload and provide a `path` (url)
      if (req.files.image[0].path) {
        newSectionData.image = req.files.image[0].path;
      } else {
        newSectionData.image = await uploadToCloudinary(req.files.image[0], "sections");
      }
    }

    // Upload background image (if any)
    if (req.files?.backgroundImage && req.files.backgroundImage[0]) {
      if (req.files.backgroundImage[0].path) {
        newSectionData.backgroundImage = req.files.backgroundImage[0].path;
      } else {
        newSectionData.backgroundImage = await uploadToCloudinary(
          req.files.backgroundImage[0],
          "sections"
        );
      }
    }

    // Create section in DB
    const section = await Section.create(newSectionData);

    // Attach section to Page model
    await Page.findByIdAndUpdate(pageId, {
      $push: { sections: section._id }
    });

    res.status(201).json({
      message: "Section created successfully",
      section,
    });

  } catch (error) {
    console.error("Create Section Error:", error);
    res.status(500).json({ error: error.message });
  }
};


// GET SECTIONS BY PAGE
// sectionController.js
exports.getSectionsByPage = async (req, res) => {
  try {
    const { pageId } = req.params;

    if (!pageId) {
      return res.status(400).json({ message: "pageId is required" });
    }

    const sections = await Section.find({ pageId }).sort({ order: 1 });
    res.status(200).json(sections);
  } catch (error) {
    console.error("Get Sections Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// UPDATE SECTION
// UPDATE SECTION (FIXED)
exports.updateSection = async (req, res) => {
  try {
    const sectionId = req.params.id;

    if (!sectionId || sectionId === "undefined") {
      return res.status(400).json({ message: "Invalid section ID" });
    }

    // Get old section first (to preserve old images)
    const oldSection = await Section.findById(sectionId);
    if (!oldSection) return res.status(404).json({ message: "Section not found" });

    // FormData se aane wale values string hoti hain -> convert properly
    const updateData = {
      heading: req.body.heading || oldSection.heading,
      title: req.body.title || oldSection.title,
      content: req.body.content || oldSection.content,
      blog: req.body.blog || oldSection.blog,
      subSections: req.body.subSections
        ? JSON.parse(req.body.subSections)
        : oldSection.subSections,
    };

    // Image Upload (if new is given) else keep old
    if (req.files?.image && req.files.image[0]) {
      if (req.files.image[0].path) {
        updateData.image = req.files.image[0].path;
      } else {
        updateData.image = await uploadToCloudinary(req.files.image[0], "sections");
      }
    } else {
      updateData.image = oldSection.image;
    }

    // Background Image Upload (if new is given) else keep old
    if (req.files?.backgroundImage && req.files.backgroundImage[0]) {
      if (req.files.backgroundImage[0].path) {
        updateData.backgroundImage = req.files.backgroundImage[0].path;
      } else {
        updateData.backgroundImage = await uploadToCloudinary(
          req.files.backgroundImage[0],
          "sections"
        );
      }
    } else {
      updateData.backgroundImage = oldSection.backgroundImage;
    }

    // UPDATE
    const section = await Section.findByIdAndUpdate(sectionId, updateData, {
      new: true,
    });

    res.json({ message: "Section updated successfully", section });

  } catch (error) {
    console.error("Update Section Error:", error);
    res.status(500).json({ error: error.message });
  }
};


// DELETE SECTION
exports.deleteSection = async (req, res) => {
try {
await Section.findByIdAndDelete(req.params.id);
res.json({ message: 'Section deleted' });
} catch (error) {
res.status(500).json({ error: error.message });
}
};