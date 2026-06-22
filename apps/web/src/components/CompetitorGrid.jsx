import CompetitorCard from './CompetitorCard'

export default function CompetitorGrid({ competitors }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {competitors.map((competitor, i) => (
        <CompetitorCard key={i} competitor={competitor} rank={i + 1} />
      ))}
    </div>
  )
}
