import React from 'react'
import Button from '../components/Button';
import Card from '../components/Card';

function Home() {
  return (
    <>
      <div className='text-red-400 text-center'>Home Page</div>
      <div className='p-4 bg-gray-200 flex justify-between items-center'>
        <h1 className='text-xl font-bold text-blue-600'>Logo</h1>
        <button className='bg-blue-500 text-white px-3 py-1 rounded'>Login</button>
      </div>

      <h2 className='text-xl text-blue-400'>Flex Box</h2>

      <div className='flex justify-between items-center bg-gray-200 p-4'>
        <div className='bg-red-400 p-3'>Box 1</div>
        <div className='bg-blue-400 p-3'>Box 2</div>
        <div className='bg-green-400 p-3'>Box 3</div>
      </div>

      <div className='flex flex-col items-center bg-gray-200 p-4 mt-2 gap-4'>
        <div className='bg-red-400 p-3'>Box 1</div>
        <div className='bg-blue-400 p-3'>Box 2</div>
        <div className='bg-green-400 p-3'>Box 3</div>
      </div>

      <h2 className='text-xl text-blue-400'>Grid System</h2>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-4'>
        <div className='bg-red-400 p-3'>Box 1</div>
        <div className='bg-blue-400 p-3'>Box 2</div>
        <div className='bg-green-400 p-3'>Box 3</div>
        <div className='bg-red-400 p-3'>Box 4</div>
        <div className='bg-blue-400 p-3'>Box 5</div>
        <div className='bg-green-400 p-3'>Box 6</div>
      </div>

      <Button onClick={() => alert("Hello")}>Click Me</Button>
      <div className='grid grid-cols-2 gap-5'>
        <Card title="Iphone 11" description="Iphone 11 second hand" />
        <Card title="Iphone 15" description="Iphone 15 second hand" />
      </div>
    </>
  )
}

export default Home