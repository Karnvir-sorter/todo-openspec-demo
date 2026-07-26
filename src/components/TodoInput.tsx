import { type KeyboardEvent } from 'react'

interface TodoInputProps {
  value: string
  onValueChange: (value: string) => void
  onAdd: (text: string) => void
}

export default function TodoInput({ value, onValueChange, onAdd }: TodoInputProps) {
  function handleAdd() {
    const trimmed = value.trim()
    if (trimmed === '') return
    onAdd(trimmed)
    onValueChange('')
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
      <button type="button" onClick={handleAdd}>
        Add
      </button>
    </div>
  )
}
