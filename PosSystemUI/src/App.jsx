import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import MasterLayout from './components/MasterLayout';

function App() {
  return (
    <div>

      <BrowserRouter>
        <Routes>

          <Route element={<MasterLayout />}>

            <Route path="/" element={<HomePage />}></Route>
            <Route path="/about" element={<AboutPage />}></Route>
            <Route path='*' element={<NotFoundPage />}></Route>

          </Route>

        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App