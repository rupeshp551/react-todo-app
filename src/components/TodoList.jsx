import React from 'react'

const TodoList = ({ todos, handleDelete, handleEdit }) => {

  return (
    <div className=''>
      {
          todos.map((todo) => (
            <div key={todo.id} className='flex justify-around border-2 items-center text-xl' > 

              <span className="grow pl-2">{todo.title}</span> 

              <div>
                <button onClick={() => handleEdit(todo)} 
                className="m-2 bg-blue-500 text-white p-2 rounded">
                  Edit
                </button> 

                <button onClick={() => handleDelete(todo.id)}
                className="m-2 bg-red-500 text-white p-2 rounded">
                  Delete
                </button> 
              </div>
              
            </div>
          ))
        }
    </div>
  )
}

export default TodoList
