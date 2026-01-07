import React from 'react'
import Navbar from '@/components/dashboard/Navbar'
import Sidebar from '@/components/dashboard/Sidebar'
import { SectionCards } from '@/components/section-cards'
import { DataTable } from '@/components/data-table'

function HomPage() {
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 bg-gray-100 min-h-screen">
          <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
          <SectionCards />
          <div className="mt-6">
            <DataTable data={[]}/>
          </div>
        </main>
      </div>
    </div>
  )
}

export default HomPage
