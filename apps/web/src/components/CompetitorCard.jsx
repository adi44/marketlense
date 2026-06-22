import { useState } from 'react'

function getThreatColor(score) {
  if (score >= 7) return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', bar: 'bg-red-500' }
  if (score >= 4) return { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', bar: 'bg-orange-500' }
  return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', bar: 'bg-green-500' }
}

function StarRating({ rating }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(full)].map((_, i) => (
        <span key={`f${i}`} className="text-yellow-400 text-sm">★</span>
      ))}
      {half && <span className="text-yellow-400 text-sm">★</span>}
      {[...Array(empty)].map((_, i) => (
        <span key={`e${i}`} className="text-gray-300 text-sm">★</span>
      ))}
      <span className="ml-1 text-xs text-gray-500">{rating}</span>
    </div>
  )
}

export default function CompetitorCard({ competitor, rank }) {
  const [expanded, setExpanded] = useState(false)
  const threat = competitor.threat_score || 0
  const threatNorm = Math.min(threat / 10, 1)
  const colors = getThreatColor(threat)
  const promotions = competitor.promotions || []

  return (
    <div className={`rounded-lg border ${colors.border} ${colors.bg} p-4 transition-shadow hover:shadow-md`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-400">#{rank}</span>
            <h3 className="font-semibold text-gray-900">{competitor.name}</h3>
          </div>
          {competitor.rating && (
            <StarRating rating={competitor.rating} />
          )}
        </div>
        <div className={`px-2 py-1 rounded text-xs font-bold ${colors.text} ${colors.bg} border ${colors.border}`}>
          {threat.toFixed(1)}
        </div>
      </div>

      <div className="mb-3">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
          <span>Threat Level</span>
          <span>{(threatNorm * 100).toFixed(0)}%</span>
        </div>
        <div className="w-full h-2 bg-white rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${colors.bar} transition-all`}
            style={{ width: `${threatNorm * 100}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>{competitor.user_ratings_total || 0} reviews</span>
        {promotions.length > 0 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            {promotions.length} promotion{promotions.length > 1 ? 's' : ''} {expanded ? '▲' : '▼'}
          </button>
        )}
      </div>

      {expanded && promotions.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-200 space-y-2">
          {promotions.map((promo, i) => (
            <div key={i} className="text-xs text-gray-600">
              <p className="font-medium">{promo.title}</p>
              {promo.link && (
                <a
                  href={promo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  Source →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
