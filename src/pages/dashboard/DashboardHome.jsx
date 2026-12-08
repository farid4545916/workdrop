import React, { useContext } from 'react'
import AuthContext from '../../context/AuthContext'
import BuyerHome from './BuyerHome.jsx'
import WorkerHome from './WorkerHome.jsx'
import AdminHome from './AdminHome.jsx'
import useUserRole from '../../hooks/useUserRole'

const DashboardHome = () => {
  const { user } = useContext(AuthContext)
  const { role: fetchedRole, roleLoading } = useUserRole()
  const storedRole = localStorage.getItem('current_role')
  const role = fetchedRole || storedRole || 'buyer'

  if(roleLoading) return null

  if (role.toLowerCase() === 'worker') return <WorkerHome />
  if (role.toLowerCase() === 'admin') return <AdminHome />
  return <BuyerHome />
}

export default DashboardHome 