import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom' 
import Register from './components/register.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes >
        <Route path='/deployStaticReact/' element={<Register/>}/>
        <Route path='/' element={<Register/>}/>
      
      </Routes>
    </>
  )
}

export default App
