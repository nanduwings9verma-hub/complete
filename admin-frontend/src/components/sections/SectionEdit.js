import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import "../../styles/Sections.css";

const SectionEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [section, setSection] = useState({});
  const [image, setImage] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [bgPreview, setBgPreview] = useState(null);
  const [subSections, setSubSections] = useState([]);

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Fetch section data
  useEffect(() => {
    if (!id) {
      setErrorMsg("Invalid section ID");
      return;
    }

    const fetchSection = async () => {
      try {
        const res = await api.get(`/sections/id/${id}`);
        setSection(res.data);
        setImagePreview(res.data.image || null);
        setBgPreview(res.data.backgroundImage || null);
        setSubSections(res.data.subSections || []);
      } catch (err) {
        console.error("Error fetching section:", err);
        setErrorMsg("Failed to load section.");
      }
    };

    fetchSection();
  }, [id]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const handleBgChange = (e) => {
    const file = e.target.files[0];
    setBackgroundImage(file);
    if (file) setBgPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) {
      setErrorMsg("Invalid section ID");
      return;
    }

    const formData = new FormData();
    formData.append("heading", section.heading || "");
    formData.append("title", section.title || "");
    formData.append("content", section.content || "");
    formData.append("blog", section.blog || "");
    formData.append("subSections", JSON.stringify(subSections));

    if (image) formData.append("image", image);
    if (backgroundImage) formData.append("backgroundImage", backgroundImage);

    try {
      const res = await api.put(`/sections/update/${id}`, formData);

      // Update local UI with returned section and show success message.
      const updatedSection = res.data?.section || res.data;
      if (updatedSection) {
        setSection(updatedSection);
        setImagePreview(updatedSection.image || imagePreview);
        setBgPreview(updatedSection.backgroundImage || bgPreview);
        setSubSections(updatedSection.subSections || subSections);
      }
      setSuccessMsg("Section updated successfully!");
    } catch (err) {
      console.error("Error updating section:", err);
      setErrorMsg("Failed to update section.");
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const items = [...subSections];
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setSubSections(items);
  };

  return (
    <div className="section-edit">
      <h1>Edit Section</h1>

      {successMsg && <div className="alert success">{successMsg}</div>}
      {errorMsg && <div className="alert error">{errorMsg}</div>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Heading"
          value={section.heading || ""}
          onChange={(e) => setSection({ ...section, heading: e.target.value })}
        />

        <input
          type="text"
          placeholder="Title"
          value={section.title || ""}
          onChange={(e) => setSection({ ...section, title: e.target.value })}
        />

        <textarea
          placeholder="Content"
          value={section.content || ""}
          onChange={(e) => setSection({ ...section, content: e.target.value })}
        />

        <textarea
          placeholder="Blog"
          value={section.blog || ""}
          onChange={(e) => setSection({ ...section, blog: e.target.value })}
        />

        <div>
          <label>Image:</label>
          <input type="file" onChange={handleImageChange} />
          {imagePreview && <img src={imagePreview} width="100" alt="Preview" />}
        </div>

        <div>
          <label>Background Image:</label>
          <input type="file" onChange={handleBgChange} />
          {bgPreview && <img src={bgPreview} width="100" alt="BG Preview" />}
        </div>

        <label style={{ marginTop: 20 }}>Subsections Order:</label>
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="subSections">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef}>
                {subSections.map((sub, index) => (
                  <Draggable
                    key={sub._id || index}
                    draggableId={String(sub._id || index)}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="draggable-box"
                      >
                        {sub.title || "Untitled"}
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        <button
          onClick={() => navigate("/pages")}
          type="submit"
          style={{ marginTop: "20px" }}
        >
          Update Section
        </button>
      </form>
    </div>
  );
};

export default SectionEdit;
