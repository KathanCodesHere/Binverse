import React from 'react'
import Navbar from './Components/Navbar'
import Menu from './Components/Menu'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import Login from './Components/Login'
import Signup from './Components/Signup'
import About from './Components/About'
import Services from './Components/Services'
import Contact from './Components/Contact'
import Admin from './Components/Admin'
import BookBin from './Components/BookBin'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Menu/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/services' element={<Services/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/admin' element={<Admin/>}></Route>
        <Route path='/book' element={<BookBin/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App