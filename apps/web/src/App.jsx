import { useState } from 'react'
import SearchBar from './components/SearchBar'
import PipelineStatus from './components/PipelineStatus'
import SummaryBar from './components/SummaryBar'
import CompetitorGrid from './components/CompetitorGrid'
import InsightsPanel from './components/InsightsPanel'

const PIPELINE_STEPS = [
  { key: 'geocoding', label: 'Geocoding' },
  { key: 'competitor_search', label: 'Search' },
  { key: 'filter', label: 'Filter' },
  { key: 'threat_scoring', label: 'Scoring' },
  { key: 'promotions', label: 'Promotions' },
  { key: 'insights', label: 'AI Insights' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  async function handleSearch(searchQuery) {
    setQuery(searchQuery)
    setLoading(true)
    setError(null)
    setResult(null)
    setCurrentStep(0)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery }),
      })

      if (!response.ok) {
        throw new Error('Analysis failed')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop()

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const data = JSON.parse(line.slice(6))

          if (data.type === 'step') {
            const stepIndex = PIPELINE_STEPS.findIndex(s => s.key === data.step)
            if (stepIndex !== -1) setCurrentStep(stepIndex)
          } else if (data.type === 'result') {
            setResult(data.payload)
            setCurrentStep(PIPELINE_STEPS.length)
          } else if (data.type === 'error') {
            throw new Error(data.message)
          }
        }
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <h1 className="text-xl font-bold text-gray-900 whitespace-nowrap">
            MarketLense
          </h1>
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {(loading || currentStep >= 0) && (
          <PipelineStatus
            steps={PIPELINE_STEPS}
            currentStep={currentStep}
            done={currentStep >= PIPELINE_STEPS.length}
          />
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            {error}
          </div>
        )}

        {result && (
          <>
            <SummaryBar
              competitors={result.top_competitors}
              query={query}
            />
            <CompetitorGrid competitors={result.top_competitors} />
            <InsightsPanel analysis={result.analysis} />
          </>
        )}

        {!loading && !result && !error && (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Discover Your Competition
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Enter a location and business type to analyze nearby competitors,
              threat scores, promotions, and get AI-powered strategic insights.
            </p>
            <div className="mt-6 text-sm text-gray-400">
              Try: "Find clothing stores near Select City Walk Delhi"
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
