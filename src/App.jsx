import { useState } from 'react'
 
import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import EtApresPage from './pages/EtApresPage'
import JerevienstechercherPage from './pages/JerevienstechercherPage'
import Parcequejetaime from './pages/Parcequejetaime'

function App() {
   

  return (
    <>
     <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/Etaprès' element={<EtApresPage/>}/>
      <Route path='/je-reviens-te-chercher' element={<JerevienstechercherPage/>}/>
      <Route path='/parce-je-taime' element={<Parcequejetaime/>}/>

     </Routes>
    </>
  )
}

export default App
