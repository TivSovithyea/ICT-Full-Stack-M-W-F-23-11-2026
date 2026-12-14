import React, { useState } from 'react'

function ConditionalRendering() {

    const [visible, setVisible] = useState(true);

    return (
        <div>
            {visible && <h1>Hello World</h1>}
            <button onClick={() => setVisible(!visible)}>Show / Hide</button>
        </div>
    )
}

export default ConditionalRendering