import React from 'react'
import Slider from './Slider'
import HowItwork from './HowItwork'
import Brands from './Brands'
import { Languages } from './Languages'
import LogoScroll from './LogoScroll'
import Timeline from './Timeline'
// import Scroll from './Scroll'


const Home = () => {
  return (
    <div>
      <Slider/>
      <Languages/>
      {/* <Scroll/> */}
      <LogoScroll/>
      <HowItwork/>
      <Brands/>
      <Timeline/>
    </div>
  )
}

export default Home