import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const PrivateRoute = ({ children }) => {
  const auth = useSelector(s => s.auth)
  if (!auth.user) return <Navigate to="/signin" replace />
  return children
}

export default PrivateRoute
