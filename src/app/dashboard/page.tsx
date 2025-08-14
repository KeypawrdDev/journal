'use client'

import { useAuthStore } from '@/lib/store/auth-store'
import { redirect } from 'next/navigation'
import { useEffect } from 'react'

export default function Dashboard() {
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      redirect('/login')
    }
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Recent Entries</h3>
          <p className="text-gray-600 dark:text-gray-400">No recent entries</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Statistics</h3>
          <p className="text-gray-600 dark:text-gray-400">Coming soon</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
          <p className="text-gray-600 dark:text-gray-400">Create new entry</p>
        </div>
      </div>
    </div>
  )
}
