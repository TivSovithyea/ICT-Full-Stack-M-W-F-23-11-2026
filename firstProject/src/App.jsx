import React from 'react'
import Greeting from './components/Greeting';
import ButtonExample from './components/ButtonExample';
import ConditionalRendering from './components/ConditionalRendering';
import ProductList from './components/ProductList';

function App() {
  return (
    <>
      <div>Hello World</div>
      <Greeting name="Dara" age="19"/>
      <Greeting name="Pisey" age="25"/>
      <Greeting name="Chan" age="30"/>
      <ButtonExample />
      <ConditionalRendering />
      <ProductList />
    </>
  )
}

export default App