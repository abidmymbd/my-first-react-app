// 

import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0)
    const [fourCount, setFourCount] = useState(0)

    const handleAdd = () => {
        const newCount = count + 4
        setCount(newCount)

        const updateCount = fourCount + 1
        setFourCount(updateCount)
    }

    const counterStyle={
        border: '2px solid blue'
    }
    return(
        <div style={counterStyle}>
            <h3>Count : {count} </h3>
            <p><small>Four : {fourCount} </small></p>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}