import React, { useEffect, useState } from 'react'

function FetchProducts() {

    const [products, setProducts] = useState();

    useEffect(() => {
        // console.log("Hello from Fetch Products");
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);
  return (
    <div>
        <ul>
            {
                products?.map((e) => <li key={e.id}>{e.title}</li>)
            }
        </ul>
    </div>
  )
}

export default FetchProducts