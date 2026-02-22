import { useState } from "react";

export function useLocalStorageState(key, defaultValue){
    const [value, setValue] = useState()
    function remove(){

    }

    return { value, setValue, remove }
}

