import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'

const Rootlayout = () => {
  return (
    <div className='max-w-7xl mx-auto'>
        <Navbar/>
        <main className='min-h-[calc(100vh-140px)]'>
          <Outlet></Outlet>
        </main>
        <Footer/>
    </div>
  )
}

export default Rootlayout