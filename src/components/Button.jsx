import { useToggle } from "../hooks/useToggle.js";
import React from 'react'

function Button() {
  const {value, toggle} = useToggle()

  return (
    <div className="toggle">
      {value && <h1>itamar</h1>}
      <button onClick={toggle}>toggle</button>
    </div>
  )
}

export default Button