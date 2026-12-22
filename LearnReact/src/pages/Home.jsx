import React from 'react'

function Home() {
  return (
    <>
      <div className='text-red-400 text-center'>Home Page</div>
      <div className='p-4 bg-gray-200 flex justify-between items-center'>
        <h1 className='text-xl font-bold text-blue-600'>Logo</h1>
        <button className='bg-blue-500 text-white px-3 py-1 rounded'>Login</button>
      </div>
    </>
  )
}

export default Home