import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../../presentation/components/Navbar'
import Footer from '../../presentation/components/Footer'

export const Mainlayout = () => {
  return (
    <div>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </div>
  )
}
