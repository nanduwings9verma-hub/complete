import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../api/api";

const CategoryBlogs = () => {
  const { category } = useParams();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const res = await api.get(`/blogs/category/${category}`);
      setBlogs(res.data.blogs);
    };
    fetchBlogs();
  }, [category]);

  return (
    <div>
      <h1>Blogs in: {category}</h1>

      {blogs.length === 0 && <p>No blogs found.</p>}

      {blogs.map((blog) => (
        <div key={blog._id}>
          <Link to={`/blogs/${blog.slug}`}>
            <h2>{blog.title}</h2>
          </Link>
          <p>{blog.shortDesc}</p>
        </div>
      ))}
    </div>
  );
};

export default CategoryBlogs;
