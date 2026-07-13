import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

const DURATIONS = {
  work: 25 * 60,   // step 37 — default work duration in seconds
  break: 5 * 60,
}

const PomodoroTimer = () => {
  const [sessionType, setSessionType] = useState('work') // 'work' | 'break'
  const [secondsLeft, setSecondsLeft] = useState(DURATIONS.work)
  const [isRunning, setIsRunning] = useState(false)

  // holds the interval ID so we can always clear the *correct* one (step 45, challenge 1)
  const intervalRef = useRef(null)

  // format seconds into MM:SS (step 44)
  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  // plays a short beep on session end (step 43) — uses Web Audio API, no external file needed
  const playAlertSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      gain.gain.setValueAtTime(0.15, ctx.currentTime)
      osc.start()
      osc.stop(ctx.currentTime + 0.4)
    } catch (err) {
      console.error('Could not play alert sound:', err)
    }
  }

  // step 39-40: start the countdown
  const startTimer = () => {
    if (intervalRef.current) return // guard: never start a second interval (step 45)
    setIsRunning(true)
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
          setIsRunning(false)
          playAlertSound()
          handleSessionEnd()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  // step 41: pause without resetting
  const pauseTimer = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = null
    setIsRunning(false)
  }

  // step 42: reset back to the current session's default duration
  const resetTimer = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = null
    setIsRunning(false)
    setSecondsLeft(DURATIONS[sessionType])
  }

  // challenge 3: what happens after a session ends — here, switch session type but wait for the user to press Start
  const handleSessionEnd = () => {
    setSessionType((prev) => {
      const next = prev === 'work' ? 'break' : 'work'
      setSecondsLeft(DURATIONS[next])
      return next
    })
  }

  // cleanup on unmount — avoids a leaked interval if the user navigates away mid-timer
  useEffect(() => {
    return () => clearInterval(intervalRef.current)
  }, [])

  const isWork = sessionType === 'work'
  const progress = 1 - secondsLeft / DURATIONS[sessionType]

  return (
    <div className="p-6 max-w-sm">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Pomodoro timer</h1>
        <p className="text-sm text-gray-500 mt-0.5">Focus in short sprints</p>
      </div>

      <div className="bg-white border border-teal-100 rounded-2xl p-8 flex flex-col items-center">
        {/* session label */}
        <span
          className={`text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full mb-6 ${
            isWork ? 'bg-teal-50 text-teal-600' : 'bg-amber-50 text-amber-600'
          }`}
        >
          {isWork ? 'Work session' : 'Break'}
        </span>

        {/* circular progress + countdown display */}
        <div className="relative w-44 h-44 mb-6">
          <svg width="176" height="176" viewBox="0 0 176 176" className="-rotate-90">
            <circle cx="88" cy="88" r="80" fill="none" stroke="#F1F5F9" strokeWidth="8" />
            <circle
              cx="88" cy="88" r="80" fill="none" strokeWidth="8" strokeLinecap="round"
              stroke={isWork ? '#14b8a6' : '#f59e0b'}
              strokeDasharray={2 * Math.PI * 80}
              strokeDashoffset={2 * Math.PI * 80 * (1 - progress)}
              style={{ transition: 'stroke-dashoffset 1s linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-4xl font-semibold text-gray-800 tabular-nums">
              {formatTime(secondsLeft)}
            </span>
          </div>
        </div>

        {/* controls */}
        <div className="flex gap-3">
          {!isRunning ? (
            <button
              onClick={startTimer}
              className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white text-[13.5px] font-medium px-4 py-2.5 rounded-xl transition-colors"
            >
              <Play className="w-4 h-4" />
              Start
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-[13.5px] font-medium px-4 py-2.5 rounded-xl transition-colors"
            >
              <Pause className="w-4 h-4" />
              Pause
            </button>
          )}

          <button
            onClick={resetTimer}
            className="inline-flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-600 text-[13.5px] font-medium px-4 py-2.5 rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default PomodoroTimer