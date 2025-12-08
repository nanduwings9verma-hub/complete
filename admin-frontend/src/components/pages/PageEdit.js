import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Loader from "../common/Loader";
import '../../styles/Pages.css';

const PageEdit = () => {
  const { id, slug } = useParams();
  const navigate = useNavigate();

  const [page, setPage] = useState({ name: "", slug: "", title: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

   // Fetch page details (supports either id or slug param)
   useEffect(() => {
    const fetchPage = async () => {
      try {
        let res;
        if (id) {
          res = await axios.get(`http://localhost:5000/api/pages/id/${id}`);
        } else if (slug) {
          res = await axios.get(`http://localhost:5000/api/pages/${slug}`);
        } else {
          throw new Error('No identifier provided');
        }

        setPage(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch page");
      } finally {
        setLoading(false);
      }
    };
    fetchPage();
  }, [id, slug]);


  const handleChange = (e) => {
    setPage({ ...page, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`http://localhost:5000/api/pages/update/${page._id}`, page);
      navigate("/pages");
    } catch (err) {
      console.error(err);
      setError("Failed to update page");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="page-edit">
      <h2>Edit Page</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={page.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Slug:</label>
          <input
            type="text"
            name="slug"
            value={page.slug}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={page.title || ""}
            onChange={handleChange}
          />
        </div>
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Update Page"}
        </Button>
      </form>
    </div>
  );
};

export default PageEdit;
