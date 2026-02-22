import { useInput } from "../hooks/useInput.js";

import React from 'react'

function Input() {
    const { value, onChange, setValue, reset } = useInput("bkjhxbcvkjb")

    return (

        <>
            <button onClick={() => setValue("ewqwqewq")}>Add Data</button>
            <button onClick={reset}>Reset</button>

            <input type="text" value={value} onChange={onChange}  />
        </>

    )
}

export default Input