import React from 'react'
import Hero from '../../components/Landing/Hero'
import CourseSection from '../../components/Landing/CourseSection'
import Testimonials from '../../components/Landing/Testimonials'
import Footer from '../../components/Landing/Footer'
import NavBar from '../../components/Landing/NavBar'
function Home() {
  return (
    <div className='flex flex-col items-center space-y-7 text-center bg-gray-50'>
      <NavBar/>
      <Hero/>
     <CourseSection/>
     <Testimonials/>
     <Footer/>
    </div>
  )
}

export default Home

