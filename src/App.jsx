import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header/Header'
import Counter from './Components/Counter/Counter'
import Login from './Components/Login/Login'

function App() {


  return (
    <>
      <Header />
      <Login />
      <Counter />
    </>
  )
}

export default App
