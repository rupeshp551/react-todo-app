import { useEffect, useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import DeleteModal from './components/DeleteModal'
import EditModal from './components/EditModal'

function App() {
  // const [ todos, setTodos ] = useState([])
  const [ todos, setTodos ] = useState(() => {
    const storedTodos = localStorage.getItem("todos")
    return storedTodos? JSON.parse(storedTodos): []
  })

  const [ delModal, setDelModal ] = useState(false)
  const [ todoToDel, setTodoToDel ] = useState(null)

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function handleAdd(value) {
    const todo = {
      id: Date.now(),
      title: value
    }

    setTodos([ ...todos, todo ])
  }

  // simple delete
  // function handleDelete(id) {
  //   setTodos(todos.filter((todo) => todo.id !== id))
  // }


  // delete with modal
  function handleDelete(id) {
    setDelModal(true)
    setTodoToDel(id)
  }

  function cancelDel() {
    setDelModal(false)
    setTodoToDel(null)
  }

  function confirmDel() {
    setTodos(todos.filter((todo) => todo.id !== todoToDel))
    cancelDel()
  }

  const [ editModal, setEditModal ] = useState(false)
  const [ todoToEdit, setTodoToEdit ] = useState(null)

  
  // edit with modal
  function handleEdit(todo) {
    setEditModal(true)
    setTodoToEdit(todo)
  }

  function cancelEdit() {
    setEditModal(false)
    setTodoToEdit(null)
  }

  function confirmEdit(newText) {
    setTodos(todos.map((todo) => todo.id === todoToEdit.id? {...todo, title: newText} : todo ))

    cancelEdit()
  }
  
  return (
    <>
      <h1 className="text-center text-4xl bg-slate-500 text-white p-4 font-bold ">Todo App</h1>

      <TodoForm handleAdd={handleAdd} />

      <TodoList todos={todos} handleDelete={handleDelete} handleEdit={handleEdit} />

      {delModal && <DeleteModal cancelDel={cancelDel} confirmDel={confirmDel} />}

      {editModal && <EditModal cancelEdit={cancelEdit} confirmEdit={confirmEdit} currentText={todoToEdit.title} />}
    </>
  )
}

export default App