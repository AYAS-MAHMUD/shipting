import React from 'react'
import { Outlet } from 'react-router'
import authimg from '../assets/authImage.png'
const Authlayout = () => {
  return (
    <div>
        <div className='max-w-7xl mx-auto flex mt-20'>
            <div  className='flex-1'>
                <Outlet></Outlet>
            </div>
            <div className='flex-1'>
                <img src={authimg} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Authlayout