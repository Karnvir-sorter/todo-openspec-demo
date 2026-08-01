import type { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onDueDateChange: (id: number, dueDate: string) => void
}

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onDueDateChange,
}: TodoItemProps) {
  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <div className="todo-main">
        <span className="todo-text" onClick={() => onToggle(todo.id)}>
          {todo.text}
        </span>
        <input
          type="date"
          className="todo-due-date-input"
          aria-label="Change due date"
          title="Due date (can be changed once)"
          value={todo.dueDate ?? ''}
          disabled={todo.dueDateLocked}
          onChange={(e) => onDueDateChange(todo.id, e.target.value)}
        />
      </div>
      <div className="todo-actions">
        <button type="button" onClick={() => onToggle(todo.id)}>
          {todo.completed ? 'Undo' : 'Complete'}
        </button>
        <button type="button" className="delete" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}
