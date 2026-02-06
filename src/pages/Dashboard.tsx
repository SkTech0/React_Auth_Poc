import { Link } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'

export function Dashboard() {
  const user = useAppSelector((s) => s.auth.user)

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Dashboard</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        {user ? `Welcome, ${user}.` : 'Welcome. Sign in to personalize.'}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/todos"
          className="block p-4 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
        >
          <span className="font-medium text-gray-900 dark:text-white">Todos</span>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Add and manage tasks</p>
        </Link>
        <Link
          to="/users"
          className="block p-4 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
        >
          <span className="font-medium text-gray-900 dark:text-white">Users</span>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Browse users (React Query)</p>
        </Link>
        <Link
          to="/performance"
          className="block p-4 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
        >
          <span className="font-medium text-gray-900 dark:text-white">Performance</span>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">useMemo, useCallback, memo</p>
        </Link>
        <Link
          to="/error-demo"
          className="block p-4 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-red-500 dark:hover:border-red-500 transition-colors"
        >
          <span className="font-medium text-gray-900 dark:text-white">Error Demo</span>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Error boundary crash demo</p>
        </Link>
      </div>
    </div>
  )
}
