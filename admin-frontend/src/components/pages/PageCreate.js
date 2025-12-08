import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import '../../styles/Pages.css';


const PageCreate = () => {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/pages/create", { name, slug, title });
      navigate("/pages");
    } catch (err) {
      console.error("Error creating page:", err);
    }
  };

  return (
    <div className="page-create">
      <h1>Create Page</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input type="text" placeholder="Slug" value={slug} onChange={e => setSlug(e.target.value)} required />
        <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default PageCreate;
