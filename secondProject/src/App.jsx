import './App.css'
import Greeting from './components/Greeting'
import ProductCard from './components/ProductCard';

function App() {

  const products = [
    {
      title: "Iphone",
      detail: "Iphone 15 Pro Max 256GB Second Hand",
      price: 700
    },
    {
      title: "Iphone 17",
      detail: "Iphone 17 Pro Max 256GB Second Hand",
      price: 1000
    },
    {
      title: "Iphone 5",
      detail: "Iphone 5 64GB Second Hand",
      price: 100
    },
  ];

  return (
    <>
      {
        products.map((e) => <ProductCard title={e.title} detail={e.detail} price={e.price} />)
      }
    </>
  )
}

export default App
