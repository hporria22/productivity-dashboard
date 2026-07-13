import React, { useState } from 'react'
import {
  LayoutGrid,
  ListTodo,
  Target,
  CalendarClock,
  Timer,
  Clock,
  ImageIcon,
  Quote,
  CloudSun,
  Settings,
  HelpCircle,
  Moon,
  ChevronDown,
  ArrowLeft,
} from 'lucide-react'
import DashboardCards from './DashboardCards'
import ToDoList from './ToDoList'
import DailyGoals from './DailyGoals'
import DailyPlanner from './DailyPlanner'
import PomodoroTimer from './PomodoroTimer'
import DateAndTime from './DateAndTime'
import DynamicBackground from './DynamicBackground'
import MotivationalQuote from './MotivationalQuote'
import Weather from './Weather'

// one entry per feature: id -> { component, label, icon } — drives both the
// sidebar nav and the view switcher, so adding a feature only means adding a row here
const NAV_ITEMS = [
  { id: 'todo', label: 'To-do list', icon: ListTodo, component: ToDoList },
  { id: 'goals', label: 'Daily goals', icon: Target, component: DailyGoals },
  { id: 'planner', label: 'Daily planner', icon: CalendarClock, component: DailyPlanner },
  { id: 'pomodoro', label: 'Pomodoro timer', icon: Timer, component: PomodoroTimer },
  { id: 'clock', label: 'Date & time', icon: Clock, component: DateAndTime },
  { id: 'background', label: 'Background', icon: ImageIcon, component: DynamicBackground },
  { id: 'quote', label: 'Quote', icon: Quote, component: MotivationalQuote },
  { id: 'weather', label: 'Weather', icon: CloudSun, component: Weather },
]

const DashboardNavigation = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [activeView, setActiveView] = useState(null) // null = show grid

  const componentMap = Object.fromEntries(NAV_ITEMS.map((item) => [item.id, item.component]))
  const activeItem = NAV_ITEMS.find((item) => item.id === activeView)

  return (
    <div className="min-h-screen bg-slate-100 flex gap-5 p-5">
      {/* ---------------- Sidebar ---------------- */}
      <aside className="w-64 shrink-0 bg-white rounded-2xl p-5 flex flex-col shadow-sm">
        <div className="flex items-center gap-2.5 px-1 mb-8">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center shrink-0">
            <LayoutGrid className="w-4.5 h-4.5 text-white" strokeWidth={2} />
          </div>
          <span className="font-semibold text-gray-900 text-[15px]">Daily Dashboard</span>
        </div>

        <nav className="flex-1 space-y-1">
          <button
            onClick={() => setActiveView(null)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors ${
              activeView === null
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <LayoutGrid className="w-4 h-4" strokeWidth={2} />
            Overview
          </button>

          <div className="pt-3 pb-1 px-3 text-[11px] font-medium text-gray-400 uppercase tracking-wide">
            Widgets
          </div>

          {NAV_ITEMS.map((item) => {
            const ItemIcon = item.icon
            const isActive = activeView === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <ItemIcon className="w-4 h-4" strokeWidth={2} />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="pt-3 mt-3 border-t border-gray-100 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-colors">
            <HelpCircle className="w-4 h-4" strokeWidth={2} />
            Help
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-colors">
            <Settings className="w-4 h-4" strokeWidth={2} />
            Settings
          </button>

          {/* dark mode row, styled to match the rest of the nav rows */}
          <div className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-gray-500">
            <Moon className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span className="flex-1 text-left">Dark mode</span>
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              onClick={() => setDarkMode(!darkMode)}
              className={`relative w-9 h-5 rounded-full transition-colors duration-200 ease-in-out shrink-0 ${
                darkMode ? 'bg-teal-500' : 'bg-slate-300'
              } focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ease-in-out ${
                  darkMode ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* profile card, pinned to the bottom like the reference */}
        <button className="mt-3 w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-[13px] font-semibold shrink-0">
            J
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[13px] font-medium text-gray-800 truncate">John Krasinski</div>
            <div className="text-[11.5px] text-gray-400 truncate">john004@gmail.com</div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
        </button>
      </aside>

      {/* ---------------- Main content ---------------- */}
      <main className="flex-1 min-w-0">
        {activeView ? (
          <div className="bg-white rounded-2xl shadow-sm min-h-full">
            <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
              <button
                onClick={() => setActiveView(null)}
                aria-label="Back to overview"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <h2 className="text-[15px] font-semibold text-gray-900">{activeItem?.label}</h2>
            </div>
            <div className="p-2">{React.createElement(componentMap[activeView])}</div>
          </div>
        ) : (
          <DashboardCards setActiveView={setActiveView} componentMap={componentMap} />
        )}
      </main>
    </div>
  )
}

export default DashboardNavigation