import React from 'react'

const TodoList = ({ todos, handleDelete, handleEdit }) => {

  return (
    <div>
      {
          todos.map((todo) => (
            <div key={todo.id} > 
              <span>{todo.title}</span> 
              <button onClick={() => handleEdit(todo)}>Edit</button> 
              <button onClick={() => handleDelete(todo.id)}>Delete</button> 
            </div>
          ))
        }
    </div>
  )
}

export default TodoList
