import { useState, type KeyboardEvent } from 'react'

interface TodoInputProps {
  value: string
  onValueChange: (value: string) => void
  onAdd: (text: string, dueDate: string | null) => void
}

export default function TodoInput({ value, onValueChange, onAdd }: TodoInputProps) {
  const [dueDate, setDueDate] = useState('')

  function handleAdd() {
    const trimmed = value.trim()
    if (trimmed === '') return
    onAdd(trimmed, dueDate === '' ? null : dueDate)
    onValueChange('')
    setDueDate('')
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="todo-input">
      <input
        type="text"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
      />
      <input
        type="date"
        aria-label="New todo due date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <button type="button" onClick={handleAdd}>
        Add
      </button>
    </div>
  )
}
