
import React from 'react'
import './index.css'

import { Routes, Route } from 'react-router'
import { BasketProvider } from './components/BasketContext'

import MainPage from './components/mainPage'
import BasketPage from './components/basketPage'

function App() {
  return (
    <BasketProvider>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/basket" element={<BasketPage />} />
      </Routes>
    </BasketProvider>
  )
}

export default App
