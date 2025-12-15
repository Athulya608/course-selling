import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header'
import LandingPage from './pages/LandingPage'
import Course from './pages/Course'
import Contact from './pages/Contact'
import Footer from './component/Footer'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'

function App() {

  return (
    <>
      <Header />
      {/* <LandingPage/>
     <Course/>
     <Contact/>  */}

      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/course' element={<Course />} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
