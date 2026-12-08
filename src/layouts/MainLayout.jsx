import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { DataProvider } from '../context/DataProvider.jsx'

const MainLayout = () => {
  return (
    <DataProvider>
      <div>
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </DataProvider>
  )
}

export default MainLayout
