import React, { useContext } from 'react'
import { Navigate, useLocation } from 'react-router'
import AuthContext from '../context/AuthContext'


const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext)
  const location = useLocation()

  if (loading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!user) {
    return <Navigate to="/auth/login" state={{ from: location.pathname }} replace />
  }

  return children
}

export default PrivateRoute 