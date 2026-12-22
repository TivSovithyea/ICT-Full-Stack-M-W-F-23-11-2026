import React from 'react'
import { NavLink, Outlet } from 'react-router-dom';

function MasterLayout() {
  return (
    <div>
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink style={{marginLeft: "15px"}} to="/about">About</NavLink>
            <NavLink style={{marginLeft: "15px"}} to="/posts">List Post</NavLink>
        </nav>
        <main>
            <Outlet />
        </main>
        <footer>2026 Powered by ICT</footer>
    </div>
  )
}

export default MasterLayout