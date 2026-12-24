import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';

function HomePage() {
    // const data = {
    //     title: "Pizza",
    //     price: "10",
    //     image: "https://olivesandlamb.com/wp-content/uploads/2024/05/Chicken-Parmesan-Pizza-10-4x5-1-819x1024.jpg",
    //     description: "Size Big, 8 Slices"
    // };

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

  return (
    <div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>


        {/* <div className='w-50 mt-3'>
            <ProductCard product={data}/>
        </div> */}

    </div>
  )
}

export default HomePage