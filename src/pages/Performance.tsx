import { useMemo, useCallback, useState, memo } from 'react'

const ExpensiveChild = memo(function ExpensiveChild({
  value,
  onIncrement,
}: {
  value: number
  onIncrement: () => void
}) {
  const computed = useMemo(() => {
    let sum = 0
    for (let i = 0; i < 1000; i++) sum += value + i
    return sum
  }, [value])

  return (
    <div className="p-4 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
      <p className="text-gray-900 dark:text-white">Value: {value}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300">Computed (useMemo): {computed}</p>
      <button
        type="button"
        onClick={onIncrement}
        className="mt-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded"
      >
        +1
      </button>
    </div>
  )
})

export function Performance() {
  const [count, setCount] = useState(0)
  const [other, setOther] = useState(0)

  const handleIncrement = useCallback(() => {
    setCount((c) => c + 1)
  }, [])

  const expensiveList = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({ id: i, label: `Item ${i + 1}` }))
  }, [])

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Performance</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        useMemo, useCallback, and React.memo examples. Open DevTools and observe re-renders.
      </p>

      <div className="space-y-6">
        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            useCallback + React.memo
          </h2>
          <ExpensiveChild value={count} onIncrement={handleIncrement} />
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Unrelated state (does not re-render ExpensiveChild)
          </h2>
          <button
            type="button"
            onClick={() => setOther((o) => o + 1)}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md"
          >
            Other: {other}
          </button>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">useMemo (list)</h2>
          <ul className="space-y-1">
            {expensiveList.map((item) => (
              <li key={item.id} className="text-gray-700 dark:text-gray-300">
                {item.label}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
