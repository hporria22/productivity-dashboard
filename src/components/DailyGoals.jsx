import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Plus, Check, Trash2 } from 'lucide-react'

const STORAGE_KEY = 'daily-goals-tasks'

const DailyGoals = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [goals, setGoals] = useState([])

  // step 83: load saved goals on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setGoals(JSON.parse(saved))
    } catch (err) {
      console.error('Failed to load goals:', err)
    }
  }, [])

  // step 82: save to localStorage on every change (add, remove, toggle all
  // flow through setGoals, so this single effect covers all three cases)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals))
  }, [goals])

  // steps 78, 83: add a new goal from the input, then reset it
  const onSubmit = (data) => {
    const newGoal = {
      id: Date.now(),
      text: data.goal.trim(),
      completed: false,
    }
    setGoals((prev) => [...prev, newGoal])
    reset()
  }

  // step 80: toggle a goal's completed state (delegation is implicit here —
  // React attaches one handler per row via the closure over t.id, same
  // pattern as toggleComplete in ToDoList)
  const toggleGoal = (id) =>
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g)))

  const deleteGoal = (id) =>
    setGoals((prev) => prev.filter((g) => g.id !== id))

  // step 81: recalculated on every render from the current goals array, so
  // it's always accurate whether a goal was added, removed, or toggled —
  // there's no separate counter to fall out of sync (challenge 1)
  const completedCount = goals.filter((g) => g.completed).length
  const totalCount = goals.length
  const progressPct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)

  return (
    <div>
      <div className="p-6 max-w-xl">
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-gray-900">Daily goals</h1>
          <p className="text-sm text-gray-500 mt-0.5">What do you want to get done today?</p>
        </div>

        {/* step 76: input + add button, same shape as ToDoList's form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 mb-2">
          <input
            type="text"
            placeholder="Add a goal for today"
            {...register('goal', { required: true, validate: (v) => v.trim().length > 0 })}
            className="flex-1 border border-gray-200 rounded-xl px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-[13.5px] font-medium px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150"
          >
            <Plus className="w-4 h-4" />
            Add goal
          </button>
        </form>

        {errors.goal && (
          <p className="text-rose-500 text-xs mb-4">Goal can't be empty</p>
        )}

        {/* step 81: progress indicator, only shown once there's something to track */}
        {totalCount > 0 && (
          <div className="mt-4 mb-1">
            <div className="flex items-center justify-between text-[13px] text-gray-500 mb-1.5">
              <span>{completedCount} of {totalCount} completed</span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-teal-500 transition-[width] duration-300 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* step 79: render each goal with a way to mark it done */}
        <ul className="space-y-2 mt-4">
          {goals.length === 0 && (
            <li className="text-[13px] text-gray-300 text-center py-8">
              No goals yet — add your first one above
            </li>
          )}

          {goals.map((g) => (
            <li
              key={g.id}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                g.completed ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-100 hover:border-gray-200'
              }`}
            >
              {/* step 80: mark complete/incomplete */}
              <button
                onClick={() => toggleGoal(g.id)}
                aria-label="Mark goal complete"
                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  g.completed ? 'bg-teal-600 border-teal-600' : 'border-gray-300 hover:border-teal-400'
                }`}
              >
                {g.completed && <Check className="w-3.5 h-3.5 text-white" />}
              </button>

              {/* challenge 3: completed goals are struck through and muted, same
                  visual language as ToDoList so the two features feel consistent */}
              <span
                className={`flex-1 text-[13.5px] ${
                  g.completed ? 'line-through text-gray-400' : 'text-gray-800'
                }`}
              >
                {g.text}
              </span>

              <button
                onClick={() => deleteGoal(g.id)}
                aria-label="Delete goal"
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

export default DailyGoals