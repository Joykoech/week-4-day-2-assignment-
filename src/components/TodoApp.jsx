import { useEffect, useState } from 'react'

const FILTERS = ['All', 'Active', 'Completed']

// Reads saved todos. If nothing is saved, or the data is damaged, start empty.
function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem('todos')) ?? []
  } catch {
    return []
  }
}

export default function TodoApp() {
  // Passing the function itself means it only runs on the first render.
  const [todos, setTodos] = useState(loadTodos)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('All')

  // Bonus: runs after a render where todos changed, and saves the new list.
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTodo(event) {
    event.preventDefault() // stop the form from reloading the page
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos([...todos, { id: Date.now(), text: trimmed, completed: false }])
    setText('')
  }

  // Copies the clicked todo with completed flipped. Others stay the same.
  function toggleTodo(id) {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  // Keeps every todo except the deleted one.
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
    setTodos(todos.filter((todo) => !todo.completed))
  }

  // These are worked out from todos on each render, so they don't need
  // their own state and can never be out of date.
  const remaining = todos.filter((todo) => !todo.completed).length
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'Active') return !todo.completed
    if (filter === 'Completed') return todo.completed
    return true
  })

  return (
    <section className="card">
      <h2>Todo list</h2>

      {/* A form lets the Enter key add a todo as well as the button */}
      <form className="row" onSubmit={addTodo}>
        <input
          className="grow"
          aria-label="New task"
          placeholder="What needs doing?"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="row">
        {FILTERS.map((name) => (
          <button
            key={name}
            className={filter === name ? 'filter active' : 'filter'}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {todos.length === 0 && <p className="empty">No tasks yet. Add one above!</p>}
      {todos.length > 0 && visibleTodos.length === 0 && (
        <p className="empty">No {filter.toLowerCase()} tasks.</p>
      )}

      <ul className="todos">
        {visibleTodos.map((todo) => (
          <li key={todo.id}>
            <button
              className={todo.completed ? 'todo-text completed' : 'todo-text'}
              aria-pressed={todo.completed}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </button>
            <button
              className="secondary"
              aria-label={`Delete ${todo.text}`}
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div className="row spread">
        <span>{remaining} {remaining === 1 ? 'item' : 'items'} remaining</span>
        <button className="secondary" onClick={clearCompleted} disabled={remaining === todos.length}>
          Clear Completed
        </button>
      </div>
    </section>
  )
}
