import useCounterWithStep from "../hooks/useCounterWithStep.js";

import React from 'react'

function ButtonStep() {
    const { value, inc, dec, reset } = useCounterWithStep(0,2)
  return (
    <div className="counter-step">
        <h1>{value}</h1>
        <div className="actiones">
            <button onClick={inc}>Increment</button>
            <button onClick={dec}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>
    </div>
  )
}

export default ButtonStep