import React, { useEffect, useState } from 'react'

function CountApp() {

    const [count, setCount] = useState(0);

    useEffect(() => {
      alert(`Count has update the value to ${count}!`);
    }, [count]);

  return (
    <div>

        <h3>{count}</h3>

        <button onClick={() => setCount(count + 2)}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>

    </div>
  )
}

export default CountApp