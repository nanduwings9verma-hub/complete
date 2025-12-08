import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/api";
import '../../styles/Sections.css';

const SectionList = () => {
const { pageId } = useParams();
const [sections, setSections] = useState([]);

const fetchSections = async () => {
try {
const res = await api.get(`/sections/page/${pageId}`);
setSections(res.data);
} catch (err) {
console.error("Error fetching sections:", err);
}
};

useEffect(() => {
if (pageId) fetchSections();
}, [pageId]);

const handleDelete = async (id) => {
if (window.confirm("Are you sure to delete this section?")) {
try {
await api.delete(`/sections/delete/${id}`);
fetchSections(); // refresh list
} catch (err) {
console.error("Error deleting section:", err);
}
}
};

return ( <div className="section-list"> <h1>Sections</h1>
<Link to={`/sections/create/${pageId}`}> <button>Add Section</button> </Link> <ul>
{sections.map((section) => ( <li key={section._id}> <h3>{section.heading || section.title}</h3> <button>
<Link to={`/sections/edit/${section._id}`}>Edit</Link> </button>
<button onClick={() => handleDelete(section._id)}>Delete</button> </li>
))} </ul> </div>
);
};

export default SectionList;
