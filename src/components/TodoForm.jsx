import React, { useState } from 'react'

const TodoForm = ({ handleAdd }) => {
    const [value, setValue] = useState("")

    function addTodo() {
        const trimmedValue = value.trim()

        if (trimmedValue === "") return

        handleAdd(trimmedValue)
        setValue("")
    }

    return (
        <form onSubmit={(e) => 
            { e.preventDefault(); 
                addTodo()
            } 
        }>

            <label htmlFor="todoInput">Todo:</label>
            <input id="todoInput" type="text" placeholder="Enter your task here..." value={value} 
            onChange={(e) => {setValue(e.target.value)}}/>

            <button type="submit">Add</button>
        </form>
    )
}

export default TodoForm
