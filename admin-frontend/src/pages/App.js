import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Dashboard from "../components/dashboard/Dashboard";

import PageList from "../components/pages/PageList";
import PageCreate from "../components/pages/PageCreate";
import PageEdit from "../components/pages/PageEdit";
import PageDetail from "../components/pages/PageDetail";

import SectionList from "../components/sections/SectionList";
import SectionCreate from "../components/sections/SectionCreate";
import SectionEdit from "../components/sections/SectionEdit";

import CreateBlog from "../components/blogs/CreateBlog";
import BlogList from "../components/blogs/BlogList";
import BlogDetails from "../components/blogs/BlogDetails";
import CategoryBlogs from "../components/blogs/CategoryBlogs";


import "../styles/App.css";

const App = () => {
  return (
    <Router>
      <div className="admin-container">
        <Sidebar />
        <div className="main-content">
          <Navbar />

          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Pages */}
            <Route path="/pages" element={<PageList />} />
            <Route path="/pages/create" element={<PageCreate />} />
            <Route path="/pages/edit/:id" element={<PageEdit />} />
            <Route path="/pages/view/:slug" element={<PageDetail />} />

            {/* Sections */}
            <Route path="/sections/manage/:pageId" element={<SectionEdit />} />

            <Route path="/sections/edit/:id" element={<SectionEdit />} />
            <Route
              path="/sections/create/:pageId"
              element={<SectionCreate />}
            />
            <Route path="/sections/:pageId" element={<SectionList />} />

            {/*blogs*/}
            <Route path="/admin/blogs/create" element={<CreateBlog />} />
            <Route path="/admin/blogs" element={<BlogList />} />
            <Route path="/blogs/:slug" element={<BlogDetails />} />
            <Route path="/blogs/category/:category" element={<CategoryBlogs />} />


          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
