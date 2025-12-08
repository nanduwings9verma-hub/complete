const mongoose = require("mongoose");

const sectionSchema = new mongoose.Schema(
  {
    pageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Page",
      required: true, // IMPORTANT
    },

    title: String,
    heading: String,
    subtitle: String,
    content: String,
    blog: String,

    image: String,
    backgroundImage: String,

    buttonText: String,
    link: String,

    order: {
      type: Number,
      default: 0, // sorting के लिए
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Section", sectionSchema);
