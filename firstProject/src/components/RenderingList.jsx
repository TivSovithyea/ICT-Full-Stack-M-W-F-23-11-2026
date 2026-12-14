import React from 'react'

function RenderingList() {

    const items = ["apple", "banana", "orange"];

    return (
        <div>
            <ul>
                {
                    items.map((e, i) => <li key={i}>{e}</li>)
                }
            </ul>
        </div>
    )
}

export default RenderingList