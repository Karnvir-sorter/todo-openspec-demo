import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

beforeEach(() => {
  render(<App />)
})

function getInput() {
  return screen.getByPlaceholderText('What needs to be done?')
}

function getAddButton() {
  return screen.getByRole('button', { name: 'Add' })
}

function getSearchInput() {
  return screen.getByPlaceholderText('Search todos...')
}

function getNewDueDateInput() {
  return screen.getByLabelText('New todo due date')
}

function getChangeDueDateInput() {
  return screen.getByLabelText('Change due date')
}

function getEmptyMessage() {
  return screen.getByText('No todos yet. Add one above!')
}

it('shows the empty state initially', () => {
  expect(getEmptyMessage()).toBeInTheDocument()
})

it('adds a todo when text is entered and Add is clicked', async () => {
  await userEvent.type(getInput(), 'Buy milk')
  await userEvent.click(getAddButton())

  expect(screen.getByText('Buy milk')).toBeInTheDocument()
  expect(getInput()).toHaveValue('')
})

it('does not add an empty todo', async () => {
  await userEvent.click(getAddButton())

  expect(getEmptyMessage()).toBeInTheDocument()
})

it('toggles completion when Complete is clicked', async () => {
  await userEvent.type(getInput(), 'Learn React')
  await userEvent.click(getAddButton())

  const completeBtn = screen.getByRole('button', { name: 'Complete' })
  await userEvent.click(completeBtn)

  expect(screen.getByText('Learn React').closest('li')).toHaveClass('completed')

  const undoBtn = screen.getByRole('button', { name: 'Undo' })
  await userEvent.click(undoBtn)

  expect(screen.getByText('Learn React').closest('li')).not.toHaveClass('completed')
})

it('deletes a todo when Delete is clicked', async () => {
  await userEvent.type(getInput(), 'Delete me')
  await userEvent.click(getAddButton())

  expect(screen.getByText('Delete me')).toBeInTheDocument()

  const deleteBtn = screen.getByRole('button', { name: 'Delete' })
  await userEvent.click(deleteBtn)

  expect(screen.queryByText('Delete me')).not.toBeInTheDocument()
  expect(getEmptyMessage()).toBeInTheDocument()
})

it('adds multiple todos', async () => {
  await userEvent.type(getInput(), 'First')
  await userEvent.click(getAddButton())
  await userEvent.type(getInput(), 'Second')
  await userEvent.click(getAddButton())
  await userEvent.type(getInput(), 'Third')
  await userEvent.click(getAddButton())

  expect(screen.getByText('First')).toBeInTheDocument()
  expect(screen.getByText('Second')).toBeInTheDocument()
  expect(screen.getByText('Third')).toBeInTheDocument()
})

it('filters todos when typing in search', async () => {
  await userEvent.type(getInput(), 'Buy Apples')
  await userEvent.click(getAddButton())
  await userEvent.type(getInput(), 'Clean Room')
  await userEvent.click(getAddButton())
  await userEvent.type(getInput(), 'Buy Bananas')
  await userEvent.click(getAddButton())

  await userEvent.type(getSearchInput(), 'Buy')

  expect(screen.getByText('Buy Apples')).toBeInTheDocument()
  expect(screen.getByText('Buy Bananas')).toBeInTheDocument()
  expect(screen.queryByText('Clean Room')).not.toBeInTheDocument()
})

it('search is case insensitive', async () => {
  await userEvent.type(getInput(), 'Clean Room')
  await userEvent.click(getAddButton())

  await userEvent.type(getSearchInput(), 'clean')

  expect(screen.getByText('Clean Room')).toBeInTheDocument()

  await userEvent.clear(getSearchInput())
  await userEvent.type(getSearchInput(), 'ROOM')

  expect(screen.getByText('Clean Room')).toBeInTheDocument()
})

function getDarkModeToggle() {
  return screen.getByRole('button', { name: /🌙|☀️/ })
}

it('toggles dark mode when not creating a todo', async () => {
  expect(document.documentElement.classList.contains('dark')).toBe(false)

  await userEvent.click(getDarkModeToggle())

  expect(document.documentElement.classList.contains('dark')).toBe(true)

  await userEvent.click(getDarkModeToggle())

  expect(document.documentElement.classList.contains('dark')).toBe(false)
})

it('does not toggle dark mode when creating a todo', async () => {
  await userEvent.type(getInput(), 'something')

  await userEvent.click(getDarkModeToggle())

  expect(document.documentElement.classList.contains('dark')).toBe(false)
  expect(getDarkModeToggle()).toBeDisabled()
})

it('adds a todo with a due date', async () => {
  await userEvent.type(getInput(), 'Submit report')
  fireEvent.change(getNewDueDateInput(), { target: { value: '2026-08-01' } })
  await userEvent.click(getAddButton())

  expect(screen.getByText('Submit report')).toBeInTheDocument()
  expect(getChangeDueDateInput()).toHaveValue('2026-08-01')
  expect(getNewDueDateInput()).toHaveValue('')
})

it('adds a todo without a due date', async () => {
  await userEvent.type(getInput(), 'No date needed')
  await userEvent.click(getAddButton())

  expect(screen.getByText('No date needed')).toBeInTheDocument()
  expect(getChangeDueDateInput()).toHaveValue('')
})

it('due dates can only be changed once', async () => {
  await userEvent.type(getInput(), 'Plan party')
  fireEvent.change(getNewDueDateInput(), { target: { value: '2026-08-10' } })
  await userEvent.click(getAddButton())

  const dueDateInput = getChangeDueDateInput()
  expect(dueDateInput).not.toBeDisabled()

  fireEvent.change(dueDateInput, { target: { value: '2026-08-15' } })

  expect(getChangeDueDateInput()).toHaveValue('2026-08-15')
  expect(getChangeDueDateInput()).toBeDisabled()

  fireEvent.change(getChangeDueDateInput(), { target: { value: '2026-08-20' } })

  expect(getChangeDueDateInput()).toHaveValue('2026-08-15')
  expect(getChangeDueDateInput()).toBeDisabled()
})
