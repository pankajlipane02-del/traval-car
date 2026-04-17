import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './component/Navbar'
import Home from './component/Home'
import About from './component/About'
import Contact from './component/Contact'
import Services from './component/Services'
import Gallery from './component/Gallery'
import Footer from './component/Footer'
import Notfound from './component/Notfound'

function App() {
  const [count, setCount] = useState(0)

  return (

      <div>
        <BrowserRouter>
        <Navbar/>
        <Routes>

          <Route path='/' element={<Home/>}>Home</Route>
          <Route path='/about' element={<About/>}>About</Route>
          <Route path='/gallery' element={<Gallery/>}>Gallery</Route>
          <Route path='/services' element={<Services/>}>Services</Route>
          <Route path='/cpntact' element={<Contact/>}>Contact</Route>
          <Route path='*/' element={<Notfound/>}></Route>

        </Routes>
        <Footer/>
        </BrowserRouter>
      </div>
  
  )
}

export default App
