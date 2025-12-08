import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api";
import '../../styles/Sections.css';


const SectionCreate = () => {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const [heading, setHeading] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [blog, setBlog] = useState("");
  const [image, setImage] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("pageId", pageId);
    formData.append("heading", heading);
    formData.append("title", title);
    formData.append("content", content);
    formData.append("blog", blog);
    if (image) formData.append("image", image);
    if (backgroundImage) formData.append("backgroundImage", backgroundImage);

    try {
      await api.post("/sections/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      // Fetch the page to get its slug, then navigate to the public view route
      try {
        const pageRes = await api.get(`/pages/id/${pageId}`);
        const slug = pageRes.data?.slug;
        if (slug) {
          navigate(`/pages/view/${slug}`);
          return;
        }
      } catch (fetchErr) {
        console.error("Could not fetch page slug:", fetchErr);
      }

      // Fallback: navigate to admin pages list for that page id
      navigate(`/pages/${pageId}`);
    } catch (err) {
      console.error("Error creating section:", err);
    }
  };

  return (
    <div className="section-create">
      <h1>Create Section</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Heading" value={heading} onChange={e => setHeading(e.target.value)} />
        <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
        <textarea placeholder="Blog" value={blog} onChange={e => setBlog(e.target.value)} />
        <input type="file" onChange={e => setImage(e.target.files[0])} />
        <input type="file" onChange={e => setBackgroundImage(e.target.files[0])} />
        <button type="submit">Create Section</button>
      </form>
    </div>
  );
};

export default SectionCreate;
