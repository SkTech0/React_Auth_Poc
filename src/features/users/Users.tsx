import { useQuery } from '@tanstack/react-query'
import { fetchUsers } from './usersApi'
import { Loader } from '../../components/Loader'

export function Users() {
  const { data: users, isLoading, isError, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })

  if (isLoading) return <Loader />
  if (isError)
    return (
      <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 text-red-700 dark:text-red-300">
        Error: {error instanceof Error ? error.message : 'Failed to load users'}
      </div>
    )

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Users</h2>
      <ul className="space-y-3">
        {users?.map((user) => (
          <li
            key={user.id}
            className="p-4 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600"
          >
            <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">@{user.username}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
