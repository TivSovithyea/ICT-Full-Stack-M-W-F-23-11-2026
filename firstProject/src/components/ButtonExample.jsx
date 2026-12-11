import React from 'react'

function ButtonExample() {

    const handleClick = () => {
        alert("User has clicked the button");
    };

    return (
        <button onDoubleClick={handleClick}>Click me</button>
    )

}

export default ButtonExample