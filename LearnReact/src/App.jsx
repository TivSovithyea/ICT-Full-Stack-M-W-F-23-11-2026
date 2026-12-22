import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import MasterLayout from './components/MasterLayout';
import NotFound from './pages/NotFound';
import Post from './pages/Post';
import PostDetail from './pages/PostDetail';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<MasterLayout />}>
            <Route path='/' element={<Home />}></Route>
            <Route path='/about' element={<About />}></Route>
            <Route path='*' element={<NotFound />}></Route>
            <Route path='/posts' element={<Post />}></Route>
            <Route path="/posts/:id" element={<PostDetail />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App