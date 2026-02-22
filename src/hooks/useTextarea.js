import { useState } from "react";

export function useTeaxtarea(initial) {
    const [value, setValue] = useState(initial)

    function onChange(e){
       setValue(e.target.value) 
    }
    function reset(){
        setValue(initial)
    }


    return {
        value,
        onChange,
        setValue,
        reset
    }
}