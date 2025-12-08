import { Navigate, Outlet } from "react-router-dom";

const AdminRoutes = () => {
  const isAdmin = true; // TODO: replace with auth logic

  return isAdmin ? <Outlet /> : <Navigate to="/" />;
};

export default AdminRoutes;
