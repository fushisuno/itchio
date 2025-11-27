import { useState } from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/home/Home'
import Header from './components/Header'
import Signup from './pages/form/Signup'
import Login from './pages/form/Login'
import Config from './pages/form/Config'
import GameJam from './pages/jams/GameJam'




function App() {
  return (
    <div
      className="flex flex-col min-h-screen w-full bg-base-200 text-base-content overflow-x-hidden"
      data-theme="custom-red"
    >
      <Header />
      <main className="w-full h-full flex justify-center items-start sm:items-center">
        <div className="w-full h-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/user/settings" element={<Config />} />
            <Route path="/gamejams" element={<GameJam />} />





          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App
