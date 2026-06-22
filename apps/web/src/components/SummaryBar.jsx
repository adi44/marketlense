export default function SummaryBar({ competitors, query }) {
  const count = competitors.length
  const avgRating =
    competitors.reduce((sum, c) => sum + (c.rating || 0), 0) / count
  const topThreat = competitors[0]

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between flex-wrap gap-3">
      <div className="text-sm text-gray-600">
        Results for <span className="font-medium text-gray-900">"{query}"</span>
      </div>
      <div className="flex items-center gap-6 text-sm">
        <div>
          <span className="text-gray-500">Competitors:</span>{' '}
          <span className="font-semibold text-gray-900">{count}</span>
        </div>
        <div>
          <span className="text-gray-500">Avg Rating:</span>{' '}
          <span className="font-semibold text-gray-900">
            {avgRating.toFixed(1)}
          </span>
        </div>
        {topThreat && (
          <div>
            <span className="text-gray-500">Top Threat:</span>{' '}
            <span className="font-semibold text-red-600">
              {topThreat.name}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
