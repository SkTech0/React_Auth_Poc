import { useState } from 'react'
import type { FormEvent } from 'react'

interface TodoItem {
  id: string
  text: string
}

export function Todo() {
  const [todos, setTodos] = useState<TodoItem[]>([])
  const [input, setInput] = useState('')

  const addTodo = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text: trimmed }])
    setInput('')
  }

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Todos</h2>
      <form onSubmit={addTodo} className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New todo"
          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
        >
          Add
        </button>
      </form>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between gap-2 py-2 px-3 bg-gray-100 dark:bg-gray-700 rounded-md"
          >
            <span className="text-gray-900 dark:text-white">{todo.text}</span>
            <button
              type="button"
              onClick={() => deleteTodo(todo.id)}
              className="text-red-600 hover:text-red-700 dark:text-red-400 font-medium text-sm"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && (
        <p className="text-gray-500 dark:text-gray-400 text-sm">No todos yet. Add one above.</p>
      )}
    </div>
  )
}
