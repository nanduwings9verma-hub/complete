import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api";
import "../../styles/Pages.css";

const PageList = () => {
  const [pages, setPages] = useState([]);
  const [expandedPage, setExpandedPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // FETCH PAGES
  useEffect(() => {
    const fetchPages = async () => {
      try {
        setLoading(true);
        const res = await api.get("/pages/all");
        setPages(res.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching pages:", err);
        setError("Failed to load pages. Try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchPages();
  }, []);

  const toggleExpand = (pageId) => {
    setExpandedPage(expandedPage === pageId ? null : pageId);
  };

  // DELETE PAGE IMMEDIATELY
  const handleDelete = async (id) => {
    try {
      await api.delete(`/pages/delete/${id}`);
      setPages((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Failed to delete page.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded"
        role="alert"
      >
        <strong>Error: </strong> {error}
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">All Pages</h1>
        <Link
          to="/pages/create"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add New Page
        </Link>
      </div>

      <div className="space-y-4">
        {pages.map((page) => (
          <div key={page._id} className="border rounded-lg overflow-hidden">
            <div
              className="flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 cursor-pointer"
              onClick={() => toggleExpand(page._id)}
            >
              <h2 className="text-xl font-semibold">
                {page.name || "Untitled Page"}
              </h2>
              <span className="text-gray-500">
                {expandedPage === page._id ? "▲" : "▼"}
              </span>
            </div>

            {expandedPage === page._id && (
              <div className="p-4 border-t flex flex-col items-end gap-3">
                <Link
                  to={`/pages/view/${page.slug}`}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm"
                >
                  View Page
                </Link>
                <br />
                <Link
                  to={`/pages/edit/${page._id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded text-sm"
                >
                  Edit Page
                </Link>

                <br />
                <button
                  onClick={() => handleDelete(page._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
                >
                  Delete Page
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageList;
