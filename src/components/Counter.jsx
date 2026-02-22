import { useCounter } from "../hooks/useCounter.js";

import React from 'react'

function Counter() {
    const {value, inc, dec, reset} = useCounter(0)

  return (  
    <div className="counter">
        <h1>{value}</h1>
        <div className="actiones">
            <button className="inc" onClick={inc}>Increment</button>
            <button className="dec" onClick={dec}>Decrement</button>
            <button className="reset" onClick={reset}>Reset</button>
        </div>
    </div>
  )
}   

export default Counter