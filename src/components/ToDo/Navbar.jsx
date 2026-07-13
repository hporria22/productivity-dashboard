import React from 'react'

const Navbar = ({ current, onFilterChange }) => {
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'completed', label: 'Completed' },
  ]

  return (
    <div className="bg-gray-800 p-4">
      <div className="flex justify-between items-center p-6">
        <div className="text-white font-bold text-xl">Tasks</div>
        <div className="flex gap-5">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => onFilterChange(f.key)}
              className={`text-sm transition-colors ${
                current === f.key ? 'text-white font-semibold' : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Navbar