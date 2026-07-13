import React, { useState, useEffect } from 'react'
import { Clock as ClockIcon } from 'lucide-react'

const DateAndTime = () => {
  // step 61: initialize with the real current time immediately, not a blank/placeholder state
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    // step 60: tick every second
    const intervalId = setInterval(() => {
      setNow(new Date())
    }, 1000)

    // step 60 / challenge 2: cleanup on unmount — this is what prevents overlapping intervals.
    // Since this effect only ever runs once (empty dependency array), only one interval
    // can exist at a time, and it's always cleared if the component re-renders or unmounts.
    return () => clearInterval(intervalId)
  }, [])

  // step 58, challenge 1: readable formatting with correct leading zeros, handled by toLocaleString
  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const formattedTime = now.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true, // set to false for 24-hour format instead
  })

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center gap-4 max-w-xs">
      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
        <ClockIcon className="w-[18px] h-[18px] text-slate-600" />
      </div>
      <div>
        <div className="font-mono text-2xl font-semibold text-gray-900 tabular-nums tracking-tight">
          {formattedTime}
        </div>
        <div className="text-[12.5px] text-gray-500 mt-0.5">
          {formattedDate}
        </div>
      </div>
    </div>
  )
}

export default DateAndTime