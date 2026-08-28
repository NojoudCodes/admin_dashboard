import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "./context/AuthContext"

const ProtectedRoute = () => {
  const { isLoggedIn, user } = useAuth()
  
  if(!isLoggedIn || user?.role !== "admin") {
    return <Navigate to="/login" replace />
  }
  
  return <Outlet /> 
}


export default ProtectedRoute