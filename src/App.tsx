import { useState } from 'react'
import type { Todo } from './types'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import './App.css'

let nextId = 1

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  function addTodo(text: string) {
    setTodos((prev) => [...prev, { id: nextId++, text, completed: false }])
  }

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const filteredTodos = searchQuery.trim() === ''
    ? todos
    : todos.filter((t) =>
        t.text.toLowerCase().includes(searchQuery.toLowerCase())
      )

  return (
    <div className="todo-app">
      <h1>Todo List</h1>
      <TodoInput onAdd={addTodo} />
      <input
        className="search-input"
        type="text"
        placeholder="Search todos..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}

export default App
