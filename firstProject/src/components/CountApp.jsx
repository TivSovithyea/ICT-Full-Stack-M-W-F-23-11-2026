import React, { useState } from 'react'

function CountApp() {

    const [count, setCount] = useState(0);

  return (
    <div>

        <h3>{count}</h3>

        <button onClick={() => setCount(count + 2)}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>

    </div>
  )
}

export default CountApp