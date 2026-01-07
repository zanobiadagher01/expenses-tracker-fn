import React from 'react'

function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-800 text-white">
      <div className="p-4">
        <h2 className="text-xl font-bold">Expense Tracker</h2>
      </div>
      <nav className="mt-4">
        <ul>
          <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Dashboard</li>
          <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Expenses</li>
          <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Reports</li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
