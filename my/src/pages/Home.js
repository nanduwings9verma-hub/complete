import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1>Welcome to Our Website</h1>
      <Link to="/dynamic-page-slug">Go to Sample Page</Link>
    </div>
  );
};

export default Home;
