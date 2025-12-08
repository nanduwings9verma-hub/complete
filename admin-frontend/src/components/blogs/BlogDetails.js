import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";

const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blogs/${slug}`);
        setBlog(res.data.blog);
      } catch (err) {
        console.error("Error fetching blog:", err);
      }
    };

    fetchBlog();
  }, [slug]);

  if (!blog) return <h3>Loading blog...</h3>;

  return (
    <div>
      <h1>{blog.title}</h1>
      <p><strong>Category:</strong> {blog.category}</p>
      <p><strong>Publish Date:</strong> {blog.publishDate}</p>
      <p><strong>Author:</strong> {blog.author}</p>

      {blog.image && <img src={blog.image} alt={blog.title} width="300" />}

      <p style={{ marginTop: "20px" }}>{blog.content}</p>
    </div>
  );
};

export default BlogDetails;
