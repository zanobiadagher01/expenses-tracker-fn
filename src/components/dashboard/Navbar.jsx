import React from 'react'

function Navbar() {
  return (
    <nav>

      <div className="flex items-center justify-between p-4">
        <div className="flex items-center">
          <span className="text-xl font-bold">Expense Tracker</span>
        </div>
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
            Logout
          </button>
        </div>
      </div>

    </nav>
  )
}

export default Navbar
