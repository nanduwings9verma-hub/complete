import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2>Admin Panel</h2>
      <nav>
        <ul>
          <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/pages">Pages</NavLink></li>
          <li><NavLink to="/admin/blogs/create">blog</NavLink></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
