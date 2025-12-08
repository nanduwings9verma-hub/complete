import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import EditSection from "../sections/SectionEdit"; // correct path
import { useSearchParams } from "react-router-dom";

const PageDetail = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const returnTo = searchParams.get("returnTo");
  console.log(returnTo)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/pages/${slug}`);
        console.log("Fetched Page:", res.data);
        setPage(res.data);
      } catch (err) {
        console.error("Page Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData(); // call async function safely
  }, [slug]);

  if (loading) return <h3>Loading...</h3>;
  if (!page) return <h3>No Page Found</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{page.name}</h1>
      <h3>Slug: {page.slug}</h3>

      <hr />

      <h2>Sections</h2>

      {/* Create Section Button */}
      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          border: "2px dashed #28a745",
          borderRadius: "8px",
          backgroundColor: "#f0f8f5",
          textAlign: "center",
        }}
      >
        <button
          onClick={() =>
            (window.location.href = `/sections/create/${page._id}`)
          }
          style={{
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
            background: "#28a745",
            color: "#fff",
            border: "none",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          + Create Section
        </button>
      </div>

      {page.sections && page.sections.length > 0 ? (
        page.sections.map((section) => (
          <div
            key={section._id}
            style={{
              marginBottom: "30px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          >
            <h3>{section.title}</h3>
            <h3>{section.heading}</h3>
            <p>{section.content}</p>

            {section.image && (
              <img
                src={section.image}
                alt="section"
                style={{
                  width: "300px",
                  borderRadius: "8px",
                  marginBottom: "10px",
                }}
              />
            )}

            {section.backgroundImage && (
              <div
                style={{
                  width: "300px",
                  height: "150px",
                  backgroundImage: `url(${section.backgroundImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: "8px",
                  marginBottom: "10px",
                }}
              />
            )}

            {section.blog && <p>Blog: {section.blog}</p>}

            {/* Navigate to the edit page for this section */}
            <button
              onClick={() =>
                (window.location.href = `/sections/edit/${section._id}`)
              }
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                background: "#007bff",
                color: "#fff",
                border: "none",
                marginRight: "10px",
              }}
            >
              Edit Section
            </button>

            <button
              onClick={() => {
                axios
                  .delete(
                    `http://localhost:5000/api/sections/delete/${section._id}`
                  )
                  .then(() => {
                    setPage((prev) => ({
                      ...prev,
                      sections: prev.sections.filter(
                        (s) => s._id !== section._id
                      ),
                    }));
                  })
                  .catch((err) => console.error("Delete Error:", err));
              }}
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                background: "#dc3545",
                color: "#fff",
                border: "none",
              }}
            >
              Delete Section
            </button>
          </div>
        ))
      ) : (
        <p>No Sections Found.</p>
      )}
    </div>
  );
};

export default PageDetail;
