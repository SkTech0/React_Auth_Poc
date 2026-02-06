import { useState } from 'react'

function CrashComponent() {
  const [shouldCrash, setShouldCrash] = useState(false)
  if (shouldCrash) throw new Error('Intentional crash for Error Boundary demo')
  return (
    <button
      type="button"
      onClick={() => setShouldCrash(true)}
      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md"
    >
      Trigger crash
    </button>
  )
}

export function ErrorDemo() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Error Demo</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Click the button below to throw an error. The Error Boundary will catch it and show a
        fallback UI.
      </p>
      <CrashComponent />
    </div>
  )
}
