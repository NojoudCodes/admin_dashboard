import { Navigate, Outlet } from "react-router-dom"

const ProtectedRoute = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === 'true'
  const userRole = localStorage.getItem("userRole")

  return (isLoggedIn && userRole === "admin") ? <Outlet /> : <Navigate to="/login" replace />
}


export default ProtectedRoute