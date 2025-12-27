import React from 'react'
import Navbar from '../components/navbar'
import Hero from '../components/Hero'
import Works from '../components/Works'
import Skills from '../components/Skills'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
     <Works/>
     <Skills/>
     <About/>
     <Contact/>
     <Footer/>
      
    </div>
  )
}

export default Home
