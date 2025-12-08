import React, { useState, useEffect } from "react";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [publishDate, setPublishDate] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const navigate = useNavigate();

  // Fetch existing categories from backend (or use local default)
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/blogs");
        const uniqueCategories = [
          ...new Set(res.data.blogs.map((b) => b.category)),
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!category.trim()) {
      alert("Please enter or select a category");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", slug);
    formData.append("category", category);
    formData.append("publishDate", publishDate);
    formData.append("shortDesc", shortDesc);
    formData.append("content", content);
    formData.append("image", image);

    try {
      await api.post("/blogs/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Blog created successfully!");

      // Reset form
      setTitle("");
      setSlug("");
      setCategory("");
      setPublishDate("");
      setShortDesc("");
      setContent("");
      setImage(null);

      // Optionally navigate to Blog List
      navigate("/admin/blogs");
    } catch (err) {
      console.error(err);
      alert("Error creating blog");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Create Blog</h2>
      <form
        onSubmit={handleCreate}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
        />

        {/* Category Select or Input */}
        <input
          type="text"
          placeholder="Type or select category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          list="category-options"
          required
        />
        <datalist id="category-options">
          {categories.map((cat) => (
            <option key={cat} value={cat} />
          ))}
        </datalist>

        <input
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Short Description"
          value={shortDesc}
          onChange={(e) => setShortDesc(e.target.value)}
          required
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />

        <button type="submit" style={{ padding: "10px" }}>
          Create Blog
        </button>
      </form>

      {/* Navigate to Blog List */}
      <button
        style={{ marginTop: "20px", padding: "10px" }}
        onClick={() => navigate("/admin/blogs")}
      >
        Go to Blog List
      </button>
    </div>
  );
};

export default CreateBlog;
