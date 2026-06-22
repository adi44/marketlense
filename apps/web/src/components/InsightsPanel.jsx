export default function InsightsPanel({ analysis }) {
  if (!analysis) return null

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
          <span className="text-indigo-600 text-sm">AI</span>
        </div>
        <h2 className="text-lg font-semibold text-gray-900">
          Strategic Insights
        </h2>
      </div>
      <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
        {analysis}
      </div>
    </div>
  )
}
