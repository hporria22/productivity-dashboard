import React, { useState, useEffect, useCallback } from 'react'

// step 62-63: one entry per time-of-day category, covering all 24 hours with no gaps (challenge 1)
const TIME_CATEGORIES = [
  { name: 'dawn',      startHour: 5,  endHour: 7,  gradient: 'linear-gradient(135deg, #fef3c7 0%, #fecaca 50%, #c4b5fd 100%)', textMode: 'dark' },
  { name: 'morning',   startHour: 7,  endHour: 11, gradient: 'linear-gradient(135deg, #bfdbfe 0%, #e0f2fe 50%, #fef9c3 100%)', textMode: 'dark' },
  { name: 'afternoon', startHour: 11, endHour: 17, gradient: 'linear-gradient(135deg, #60a5fa 0%, #93c5fd 50%, #bfdbfe 100%)', textMode: 'dark' },
  { name: 'evening',   startHour: 17, endHour: 20, gradient: 'linear-gradient(135deg, #fb923c 0%, #f472b6 50%, #7c3aed 100%)', textMode: 'light' },
  { name: 'night',     startHour: 20, endHour: 24, gradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e293b 100%)', textMode: 'light' },
  { name: 'late-night',startHour: 0,  endHour: 5,  gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #020617 100%)', textMode: 'light' },
]

// step 64-65: match current hour to its category
const getCategoryForHour = (hour) =>
  TIME_CATEGORIES.find((cat) => hour >= cat.startHour && hour < cat.endHour) || TIME_CATEGORIES[TIME_CATEGORIES.length - 1]

const DynamicBackground = ({ children }) => {
  const [category, setCategory] = useState(() => getCategoryForHour(new Date().getHours()))

  const checkAndUpdate = useCallback(() => {
    const currentHour = new Date().getHours()
    const matched = getCategoryForHour(currentHour)
    // only update state if the category actually changed — avoids unnecessary re-renders every check
    setCategory((prev) => (prev.name !== matched.name ? matched : prev))
  }, [])

  // step 68: periodically re-check in case the app stays open across a time boundary
  useEffect(() => {
    const intervalId = setInterval(checkAndUpdate, 60 * 1000) // check every minute
    return () => clearInterval(intervalId)
  }, [checkAndUpdate])

  return (
    <div
      className="min-h-screen transition-[background] duration-[2000ms] ease-in-out"
      style={{ background: category.gradient }}
    >
      {/* step 67 + challenge 2: a translucent scrim ensures text stays readable regardless of
          which gradient is active underneath, without needing separate text-color logic everywhere */}
      <div
        className={`min-h-screen backdrop-blur-[1px] transition-colors duration-[2000ms] ease-in-out ${
          category.textMode === 'light' ? 'bg-black/10 text-white' : 'bg-white/40 text-gray-900'
        }`}
      >
        {children}
      </div>
    </div>
  )
}

export default DynamicBackground