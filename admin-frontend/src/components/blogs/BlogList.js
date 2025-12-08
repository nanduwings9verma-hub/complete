import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { Link } from "react-router-dom";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get("/blogs");
        setBlogs(res.data.blogs);

        const uniqueCategories = [
          ...new Set(res.data.blogs.map((b) => b.category)),
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    };
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await api.delete(`/blogs/${id}`);
        setBlogs(blogs.filter((blog) => blog._id !== id));
      } catch (err) {
        console.error("Error deleting blog:", err);
      }
    }
  };

  const filteredBlogs = selectedCategory
    ? blogs.filter((b) => b.category === selectedCategory)
    : blogs;

  return (
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <h1>Blog List</h1>

      {/* Category Filter Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button
          style={{ marginRight: "10px" }}
          onClick={() => setSelectedCategory("")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            style={{ marginRight: "10px" }}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredBlogs.length === 0 && <p>No blogs found.</p>}

      {filteredBlogs.map((blog) => (
        <div
          key={blog._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <Link to={`/blogs/${blog.slug}`}>
            <h2 style={{ cursor: "pointer", color: "blue" }}>{blog.title}</h2>
          </Link>

          <p><strong>Category:</strong> {blog.category}</p>
          <p><strong>Publish Date:</strong> {blog.publishDate}</p>
          <p><strong>Author:</strong> {blog.author}</p>

          <p>{blog.shortDesc}</p>

          {blog.image && <img src={blog.image} alt={blog.title} width="150" />}

          <div style={{ marginTop: "10px" }}>
            <Link to={`/blogs/edit/${blog._id}`}>
              <button style={{ marginRight: "10px" }}>Edit</button>
            </Link>

            <button onClick={() => handleDelete(blog._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogList;
