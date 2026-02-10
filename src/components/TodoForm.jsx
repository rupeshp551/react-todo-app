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
        }

        className='border-2 text-center p-3 text-xl'
        >

            <label htmlFor="todoInput"></label>
            <input id="todoInput" type="text" placeholder="Enter your task here..." value={value} 
            onChange={(e) => {setValue(e.target.value)}}
            
            className='border-2 border-gray-500 rounded outline-none p-3 w-[40%] mr-2 '
            />

            <button type="submit" className='bg-green-500 text-white p-3 rounded '>Add</button>
        </form>
    )
}

export default TodoForm
