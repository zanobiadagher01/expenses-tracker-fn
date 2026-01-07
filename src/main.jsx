import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AnimatedGlow from './components/elements/AnimatedGlow'
import HomePage from './pages/dashboard/HomePage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>

     <div className='relative bg-slate-800 w-screen h-screen flex items-center justify-center'>

    <Routes>
    <Route path='/' element={<App/>} />
    <Route path='/login' element={<LoginPage/>} />
    <Route path='/register' element={<RegisterPage/>}/>
    <Route path='/home' element={<HomePage/>}/>
      
    </Routes>

    
  <AnimatedGlow/>
    </div>
    </BrowserRouter>
  </StrictMode>,
)
