import { useState } from 'react'
 
import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import EtApresPage from './pages/EtApresPage'

function App() {
   

  return (
    <>
     <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/Etaprès' element={<EtApresPage/>}/>
     </Routes>
    </>
  )
}

export default App
