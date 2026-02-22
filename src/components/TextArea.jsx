import { useTeaxtarea } from "../hooks/useTextarea.js"



function Input() {
    const { value, onChange, setValue, reset } = useTeaxtarea("bkjhxbcvkjb")

    return (

        <>
            <button onClick={() => setValue("ewqwqewq")}>Add Data</button>
            <button onClick={reset}>Reset</button>

            <input type="text" value={value} onChange={onChange}  />
        </>

    )
}

export default Input