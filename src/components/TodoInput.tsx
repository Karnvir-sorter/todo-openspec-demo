import { useState, type KeyboardEvent } from 'react'

interface TodoInputProps {
  onAdd: (text: string) => void
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState('')

  function handleAdd() {
    const trimmed = value.trim()
    if (trimmed === '') return
    onAdd(trimmed)
    setValue('')
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="todo-input">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
      />
      <button type="button" onClick={handleAdd}>
        Add
      </button>
    </div>
  )
}
