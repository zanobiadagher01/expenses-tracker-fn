import {  Link } from 'react-router-dom'
import './App.css'
import { Button } from './components/ui/button'
import { useEffect } from 'react'

function App() {

  useEffect(()=>{
    fetch("http://localhost:4000/api").then(res=>{
      res.json()
    }).then(data=>{
      console.log(data)
    })
  },[])

  return (
    <>
    

  <div className='z-999'>
          <h1 className='text-5xl font-black text-transparent bg-gradient-to-l  from-blue-500 to to-pink-300 bg-clip-text'>Welcome To the wallet</h1>
          <p className='      text-white/90'>This wallet is your way to the finecial freedom</p>
          <Link className='w-fit h-fit' to={"/login"}>
            <Button className={"mt-10 mx-auto block"} size='lg' variant='outline' >
              Login
            </Button>
          </Link>
  </div>
    </>
  )
}

export default App
