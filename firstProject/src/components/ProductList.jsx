import React from 'react'

function ProductList() {

    const products = [
        {
            id: 1,
            name: "Apple",
            price: 1
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
        {
            id: 2,
            name: "Pizza",
            price: 3
        },
    ];

  return (
    <div>{products.map((e) => <h1 key={e.id}>{e.name}</h1>)}</div>
  )
}

export default ProductList