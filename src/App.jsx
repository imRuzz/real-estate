import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Section/Home'
import About from './Components/Section/About'
import Properties from './Components/Section/Properties'
import Contact from './Components/Section/Contact'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Home />
      <About />
      <Properties />
      <Contact />
    </div>
  )
}

export default App
