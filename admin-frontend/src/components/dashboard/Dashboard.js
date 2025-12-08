import axios from '../../api/api';
import { useState, useEffect } from 'react';
import "../../styles/Dashboard.css"
const Dashboard = () => {
  const [pages, setPages] = useState([]);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/pages/all'); // backend route
        setPages(res.data);
      } catch (err) {
        console.error("Error fetching pages:", err);
      }
    };
    fetchPages();
  }, []);

  return (
    <div className="dashboard-cards">
      <div className="card">
        <h3>Total Pages</h3>
        <p>{pages.length}</p>
      </div>
    </div>
  );
};

export default Dashboard;
