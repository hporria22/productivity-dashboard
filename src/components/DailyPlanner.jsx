import React, { useState, useEffect, useCallback } from 'react'
import { Clock } from 'lucide-react'

const STORAGE_KEY = 'daily-planner-slots'

// generates slots for every hour, 6 AM to 11 PM (adjust range as you like)
const generateTimeSlots = () => {
  const slots = []
  for (let hour = 6; hour <= 23; hour++) {
    slots.push({
      hour,
      label: new Date(2000, 0, 1, hour).toLocaleTimeString([], { hour: 'numeric', hour12: true }),
    })
  }
  return slots
}

const timeSlots = generateTimeSlots()

const DailyPlanner = () => {
  // plan is keyed by hour: { 6: "text", 14: "text", ... }
  const [plan, setPlan] = useState({})
  const currentHour = new Date().getHours()

  // load saved plan once, on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setPlan(JSON.parse(saved))
    } catch (err) {
      console.error('Failed to load planner data:', err)
    }
  }, [])

  // debounced save — waits until the user pauses typing for 400ms, instead of saving every keystroke
  const saveTimer = React.useRef(null)
  const persistPlan = useCallback((updatedPlan) => {
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlan))
    }, 400)
  }, [])

  const handleChange = (hour, value) => {
    const updated = { ...plan, [hour]: value }
    setPlan(updated)
    persistPlan(updated)
  }

  const handleClear = (hour) => {
    const updated = { ...plan }
    delete updated[hour]
    setPlan(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) // clear saves immediately, no debounce needed
  }

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Daily planner</h1>
        <p className="text-sm text-gray-500 mt-0.5">Shape the day ahead, hour by hour</p>
      </div>

      <div className="space-y-1.5">
        {timeSlots.map((slot) => {
          const isNow = slot.hour === currentHour
          const value = plan[slot.hour] ?? '' // graceful fallback — never renders "undefined"

          return (
            <div
              key={slot.hour}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 border transition-colors ${
                isNow
                  ? 'bg-amber-50 border-amber-200'
                  : 'bg-white border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="w-16 shrink-0 flex items-center gap-1.5">
                {isNow && <Clock className="w-3.5 h-3.5 text-amber-500" />}
                <span className={`text-[12.5px] font-medium ${isNow ? 'text-amber-700' : 'text-gray-400'}`}>
                  {slot.label}
                </span>
              </div>

              <input
                type="text"
                value={value}
                onChange={(e) => handleChange(slot.hour, e.target.value)}
                placeholder="Nothing planned"
                className="flex-1 bg-transparent text-[13.5px] text-gray-800 placeholder:text-gray-300 focus:outline-none"
              />

              {value && (
                <button
                  onClick={() => handleClear(slot.hour)}
                  className="text-gray-300 hover:text-rose-500 text-xs transition-colors"
                  aria-label="Clear this slot"
                >
                  ✕
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DailyPlanner