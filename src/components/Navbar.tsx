import { Link, useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../app/hooks'
import { logout } from '../features/auth/authSlice'
import { useTheme } from '../context/ThemeContext'

export function Navbar() {
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated)
  const user = useAppSelector((s) => s.auth.user)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <nav className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 flex items-center justify-between h-14">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
            React Learning Hub
          </Link>
          <Link to="/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            Dashboard
          </Link>
          <Link to="/todos" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            Todos
          </Link>
          <Link to="/users" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            Users
          </Link>
          <Link to="/performance" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            Performance
          </Link>
          <Link to="/error-demo" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            Error Demo
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="px-3 py-1.5 rounded-md bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-500"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-600 dark:text-gray-300">{user ?? 'User'}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-md bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm font-medium hover:bg-red-200 dark:hover:bg-red-900/50"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-3 py-1.5 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
