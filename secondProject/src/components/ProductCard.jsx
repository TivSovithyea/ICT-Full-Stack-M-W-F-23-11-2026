import React from 'react'

function ProductCard(props) {
    
    return (
        <div>
            <h2>{props.title}</h2>
            <p>{props.detail}</p>
            <h3>{props.price}</h3>
        </div>
    )
}

export default ProductCard