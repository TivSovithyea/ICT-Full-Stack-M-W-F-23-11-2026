import React, { useState } from 'react'

function ControlComponent() {

    const [text, setText] = useState("");

    return (
        <div>

            <h2>{text}</h2>

            <input value={text} onChange={(e) => setText(e.target.value)} />

        </div>
    )
}

export default ControlComponent