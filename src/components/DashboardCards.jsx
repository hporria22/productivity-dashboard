import React, { useState, useEffect } from 'react'
import {
  ListChecks, CalendarDays, Quote, TimerReset,
  CloudSun, Clock, Sparkles, Target, ArrowUpRight
} from 'lucide-react'

const cards = [
  {
    key:'todo',
    title: 'To-do list',
    subtitle: 'Track what needs doing',
    icon: ListChecks,
    accent: 'indigo',
    preview: 'checklist',
  },
  {
    key:'planner',
    title: 'Daily planner',
    subtitle: 'Shape the day ahead',
    icon: CalendarDays,
    accent: 'amber',
    preview: 'timeline',
  },
  {
    key:'quote',
    title: 'Motivation quote',
    subtitle: 'A line to carry with you',
    icon: Quote,
    accent: 'rose',
    preview: 'quote',
  },
  {
    key:'pomodoro',
    title: 'Pomodoro timer',
    subtitle: 'Focus in short sprints',
    icon: TimerReset,
    accent: 'teal',
    preview: 'ring',
  },
  {
    key:'weather',
    title: 'Weather',
    subtitle: 'What to dress for',
    icon: CloudSun,
    accent: 'sky',
    preview: 'weather',
  },
  {
    key:'clock',
    title: 'Date and time',
    subtitle: 'Right now, exactly',
    icon: Clock,
    accent: 'slate',
    preview: 'clock',
  },
  {
    key:'background',
    title: 'Dynamic background',
    subtitle: 'A scene that shifts with the day',
    icon: Sparkles,
    accent: 'violet',
    preview: 'gradient',
  },
    {
        key:'goals',
        title: 'Daily goals',
        subtitle: 'Three things that matter today',
        icon: Target,
        accent: 'emerald',
        preview: 'goals',
    },
]

const accentClasses = {
  indigo: { chip: 'bg-indigo-50 text-indigo-600', ring: 'group-hover:border-indigo-200', bar: 'bg-indigo-500' },
  amber:  { chip: 'bg-amber-50 text-amber-600', ring: 'group-hover:border-amber-200', bar: 'bg-amber-500' },
  rose:   { chip: 'bg-rose-50 text-rose-600', ring: 'group-hover:border-rose-200', bar: 'bg-rose-500' },
  teal:   { chip: 'bg-teal-50 text-teal-600', ring: 'group-hover:border-teal-200', bar: 'bg-teal-500' },
  sky:    { chip: 'bg-sky-50 text-sky-600', ring: 'group-hover:border-sky-200', bar: 'bg-sky-500' },
  slate:  { chip: 'bg-slate-100 text-slate-600', ring: 'group-hover:border-slate-300', bar: 'bg-slate-500' },
  violet: { chip: 'bg-violet-50 text-violet-600', ring: 'group-hover:border-violet-200', bar: 'bg-violet-500' },
  emerald:{ chip: 'bg-emerald-50 text-emerald-600', ring: 'group-hover:border-emerald-200', bar: 'bg-emerald-500' },
}

const Preview = ({ type, accent }) => {
  const a = accentClasses[accent]

  if (type === 'checklist') {
    return (
      <div className="flex flex-col gap-1.5">
        {[true, true, false].map((done, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-[4px] border ${done ? `${a.bar} border-transparent` : 'border-gray-300'}`} />
            <span className={`h-1.5 rounded-full bg-gray-200 ${i === 0 ? 'w-20' : i === 1 ? 'w-14' : 'w-24'}`} />
          </div>
        ))}
      </div>
    )
  }

  if (type === 'clock') {
    const [time, setTime] = useState(new Date())
    useEffect(() => {
      const t = setInterval(() => setTime(new Date()), 1000)
      return () => clearInterval(t)
    }, [])
    return (
      <div className="font-mono text-2xl tracking-tight text-gray-800">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </div>
    )
  }

  if (type === 'ring') {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="none" stroke="#E5E7EB" strokeWidth="4" />
        <circle
          cx="20" cy="20" r="16" fill="none" strokeWidth="4" strokeLinecap="round"
          stroke="currentColor" className="text-teal-500"
          strokeDasharray={`${2 * Math.PI * 16}`}
          strokeDashoffset={`${2 * Math.PI * 16 * 0.35}`}
          transform="rotate(-90 20 20)"
        />
      </svg>
    )
  }

  if (type === 'timeline') {
    return (
      <div className="flex items-center gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`h-6 w-1.5 rounded-full ${i === 2 ? a.bar : 'bg-gray-200'}`} />
        ))}
      </div>
    )
  }

  if (type === 'weather') {
    return <div className="text-3xl font-semibold text-sky-600">24°<span className="text-sm font-normal text-gray-400 ml-1">Clear</span></div>
  }

  if (type === 'quote') {
    return <div className="text-[13px] italic text-gray-400 leading-snug">"Small steps, every day."</div>
  }

  if (type === 'gradient') {
    return <div className="w-full h-8 rounded-md bg-gradient-to-r from-violet-200 via-fuchsia-100 to-amber-100" />
  }

  if (type === 'goals') {
    return (
      <div className="flex gap-1.5">
        {[1, 2, 3].map((n) => (
          <span key={n} className="w-6 h-6 rounded-full border-2 border-emerald-400 flex items-center justify-center text-[10px] font-medium text-emerald-600">
            {n}
          </span>
        ))}
      </div>
    )
  }

  return null
}

const DashboardCards = ({setActiveView}) => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Your dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Everything you check daily, in one place</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {

        // console.log('c.key:', c); // Debugging line to check the value of c.key

          const a = accentClasses[c.accent]
          const Icon = c.icon
        //   console.log(c.key)

        //   console.log('onSelect:', onSelect(c.key)); // Debugging line to check if onSelect is passed correctly`   
          return (
            <div
            onClick={() => setActiveView(c.key)}
              key={c.title}
              className={`group relative    bg-white border border-gray-100 ${a.ring} rounded-2xl p-4 flex flex-col justify-between h-40 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gray-100 cursor-pointer`}
            >
              <div className="flex items-start justify-between">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${a.chip}`}>
                  <Icon className="w-10 h-10" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>

              <div>
                <h2 className="text-[14.5px] font-semibold text-gray-900">{c.title}</h2>
                <p className="text-[12px] text-gray-400 mt-0.5">{c.subtitle}</p>
              </div>

              <div className="mt-2">
                <Preview type={c.preview} accent={c.accent} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DashboardCards