import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Plus, Star, Check, Trash2 } from 'lucide-react'
import Navbar from './ToDo/Navbar'

const STORAGE_KEY = 'todo-list-tasks'

const ToDoList = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all') // 'all' | 'pending' | 'completed'

  // load saved tasks on mount (step 17)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setTasks(JSON.parse(saved))
    } catch (err) {
      console.error('Failed to load tasks:', err)
    }
  }, [])

  // save to localStorage whenever tasks change (step 16)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  // add a new task (steps 12, 13, 18 — validation, creation, and reset all happen via react-hook-form)
  const onSubmit = (data) => {
    const newTask = {
      id: Date.now(),
      text: data.task.trim(),
      important: false,
      completed: false,
    }
    setTasks((prev) => [...prev, newTask])
    reset() // clears input after adding
  }

  // steps 14–15: toggle handlers, shared across every task row
  const toggleImportant = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, important: !t.important } : t)))

  const toggleComplete = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id))

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'pending') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  return (
    <div>
      <Navbar current={filter} onFilterChange={setFilter} />

      <div className="p-6 max-w-xl">
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-gray-900">To-do list</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track what needs doing</p>
        </div>

        {/* input + add button (step 9) */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 mb-2">
          <input
            type="text"
            placeholder="What needs doing?"
            {...register('task', { required: true, validate: (v) => v.trim().length > 0 })}
            className="flex-1 border border-gray-200 rounded-xl px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-[13.5px] font-medium px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150"
          >
            <Plus className="w-4 h-4" />
            Add task
          </button>
        </form>

        {errors.task && (
          <p className="text-rose-500 text-xs mb-4">Task can't be empty</p>
        )}

        {/* task list container (step 9, 13) */}
        <ul className="space-y-2 mt-4">
          {filteredTasks.length === 0 && (
            <li className="text-[13px] text-gray-300 text-center py-8">
              {filter === 'all' ? 'No tasks yet' : `No ${filter} tasks`}
            </li>
          )}

          {filteredTasks.map((t) => (
            <li
              key={t.id}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                t.completed ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-100 hover:border-gray-200'
              }`}
            >
              {/* mark complete (step 14) */}
              <button
                onClick={() => toggleComplete(t.id)}
                aria-label="Mark complete"
                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  t.completed ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                {t.completed && <Check className="w-3.5 h-3.5 text-white" />}
              </button>

              <span
                className={`flex-1 text-[13.5px] ${
                  t.completed ? 'line-through text-gray-400' : 'text-gray-800'
                }`}
              >
                {t.text}
              </span>

              {/* mark important (step 14) */}
              <button
                onClick={() => toggleImportant(t.id)}
                aria-label="Mark important"
                className="shrink-0"
              >
                <Star
                  className={`w-4 h-4 transition-colors ${
                    t.important ? 'fill-amber-400 text-amber-400' : 'text-gray-300 hover:text-amber-300'
                  }`}
                />
              </button>

              {/* delete (step 14) */}
              <button
                onClick={() => deleteTask(t.id)}
                aria-label="Delete task"
                className="shrink-0 text-gray-300 hover:text-rose-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ToDoList