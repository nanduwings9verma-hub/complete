import React, { useEffect, useState } from "react";
import { getAllPages } from "../api/api";
import { Link } from "react-router-dom";

const AllPages = () => {
  const [pages, setPages] = useState([]);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const { data } = await getAllPages();  // GET /pages/all
        setPages(data);
      } catch (error) {
        console.error("Error fetching pages:", error);
      }
    };
    fetchPages();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Pages</h2>

      {pages.length === 0 && <p>No pages found.</p>}

      <ul>
        {pages.map((page) => (
          <li key={page._id} style={{ marginBottom: "10px" }}>
            <strong>{page.name}</strong> — {page.slug}
            
            {/* Link to Dynamic Page */}
            <Link 
              to={`/pages/${page.slug}`} 
              style={{ marginLeft: "10px", color: "blue" }}
            >
              View Page
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllPages;
