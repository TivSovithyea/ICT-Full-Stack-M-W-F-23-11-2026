import React from 'react'

function ConditionalRendering() {

    const visible = true;

    return (
        <div>
            {visible && <h1>Hello World</h1>}
        </div>
    )
}

export default ConditionalRendering