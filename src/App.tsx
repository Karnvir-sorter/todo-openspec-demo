import { useState, useEffect } from 'react'
import type { Todo } from './types'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import './App.css'

let nextId = 1

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [todoInputValue, setTodoInputValue] = useState('')

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  function addTodo(text: string, dueDate: string | null) {
    setTodos((prev) => [
      ...prev,
      { id: nextId++, text, completed: false, dueDate, dueDateLocked: false },
    ])
  }

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  function changeDueDate(id: number, dueDate: string) {
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id !== id || t.dueDateLocked) return t
        return { ...t, dueDate, dueDateLocked: true }
      })
    )
  }

  const isCreatingTodo = todoInputValue.trim() !== ''

  const filteredTodos = searchQuery.trim() === ''
    ? todos
    : todos.filter((t) =>
        t.text.toLowerCase().includes(searchQuery.toLowerCase())
      )

  return (
    <div className="todo-app">
      <div className="todo-header">
        <h1>Todo List</h1>
        <button
          type="button"
          className="dark-mode-toggle"
          disabled={isCreatingTodo}
          onClick={() => setIsDarkMode((prev) => !prev)}
        >
          {isDarkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
      <TodoInput value={todoInputValue} onValueChange={setTodoInputValue} onAdd={addTodo} />
      <input
        className="search-input"
        type="text"
        placeholder="Search todos..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onDueDateChange={changeDueDate}
      />
    </div>
  )
}

export default App
