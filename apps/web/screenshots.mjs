import puppeteer from 'puppeteer'

const URL = 'http://localhost:5173'

async function main() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    executablePath: '/usr/bin/google-chrome',
  })

  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900 })

  // Screenshot 1: Landing page (empty state)
  await page.goto(URL, { waitUntil: 'networkidle0' })
  await page.screenshot({ path: 'screenshots/01-landing.png', fullPage: true })
  console.log('✓ Landing page captured')

  // Screenshot 2: With search text typed
  await page.type('input[type="text"]', 'Find clothing stores near Select City Walk Delhi')
  await page.screenshot({ path: 'screenshots/02-search-typed.png', fullPage: true })
  console.log('✓ Search typed captured')

  // Screenshot 3: Simulate pipeline in progress using page.evaluate to set React state
  await page.evaluate(() => {
    // Inject mock data to show pipeline + results states
    const root = document.getElementById('root')
    root.innerHTML = `
      <div class="min-h-screen bg-gray-50">
        <header class="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div class="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
            <h1 class="text-xl font-bold text-gray-900 whitespace-nowrap">MarketLense</h1>
            <form class="flex-1 flex gap-2">
              <input type="text" value="Find clothing stores near Select City Walk Delhi" class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" disabled />
              <button type="button" disabled class="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium text-sm opacity-50 cursor-not-allowed">Analyzing...</button>
            </form>
          </div>
        </header>
        <main class="max-w-7xl mx-auto px-4 py-6 space-y-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <div class="flex items-center justify-between">
              ${['Geocoding', 'Search', 'Filter', 'Scoring', 'Promotions', 'AI Insights'].map((label, i) => `
                <div class="flex items-center flex-1">
                  <div class="flex flex-col items-center">
                    <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${i < 3 ? 'bg-green-500 text-white' : i === 3 ? 'bg-blue-500 text-white animate-pulse' : 'bg-gray-200 text-gray-500'}">
                      ${i < 3 ? '✓' : i + 1}
                    </div>
                    <span class="mt-1 text-xs ${i <= 3 ? 'text-gray-900 font-medium' : 'text-gray-400'}">${label}</span>
                  </div>
                  ${i < 5 ? `<div class="flex-1 h-0.5 mx-2 ${i < 3 ? 'bg-green-500' : 'bg-gray-200'}"></div>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </main>
      </div>
    `
  })
  await page.screenshot({ path: 'screenshots/03-pipeline-progress.png', fullPage: true })
  console.log('✓ Pipeline progress captured')

  // Screenshot 4: Full results view with competitor cards + insights
  await page.evaluate(() => {
    const root = document.getElementById('root')
    root.innerHTML = `
      <div class="min-h-screen bg-gray-50">
        <header class="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div class="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
            <h1 class="text-xl font-bold text-gray-900 whitespace-nowrap">MarketLense</h1>
            <form class="flex-1 flex gap-2">
              <input type="text" value="Find clothing stores near Select City Walk Delhi" class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm" />
              <button type="button" class="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700">Analyze</button>
            </form>
          </div>
        </header>
        <main class="max-w-7xl mx-auto px-4 py-6 space-y-6">
          <!-- Pipeline done -->
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <div class="flex items-center justify-between">
              ${['Geocoding', 'Search', 'Filter', 'Scoring', 'Promotions', 'AI Insights'].map((label, i) => `
                <div class="flex items-center flex-1">
                  <div class="flex flex-col items-center">
                    <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium bg-green-500 text-white">✓</div>
                    <span class="mt-1 text-xs text-gray-900 font-medium">${label}</span>
                  </div>
                  ${i < 5 ? '<div class="flex-1 h-0.5 mx-2 bg-green-500"></div>' : ''}
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Summary bar -->
          <div class="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between flex-wrap gap-3">
            <div class="text-sm text-gray-600">Results for <span class="font-medium text-gray-900">"Find clothing stores near Select City Walk Delhi"</span></div>
            <div class="flex items-center gap-6 text-sm">
              <div><span class="text-gray-500">Competitors:</span> <span class="font-semibold text-gray-900">5</span></div>
              <div><span class="text-gray-500">Avg Rating:</span> <span class="font-semibold text-gray-900">4.2</span></div>
              <div><span class="text-gray-500">Top Threat:</span> <span class="font-semibold text-red-600">Pantaloons</span></div>
            </div>
          </div>

          <!-- Competitor cards grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${[
              { name: 'Pantaloons', rating: 4.3, reviews: 2847, threat: 8.6, promos: 3 },
              { name: 'Shoppers Stop', rating: 4.1, reviews: 1923, threat: 7.2, promos: 2 },
              { name: 'Manyavar', rating: 4.5, reviews: 1456, threat: 6.8, promos: 0 },
              { name: 'Zara', rating: 4.4, reviews: 3201, threat: 8.9, promos: 1 },
              { name: 'H&M', rating: 4.0, reviews: 2156, threat: 7.5, promos: 4 },
            ].map((c, i) => {
              const colors = c.threat >= 7
                ? { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', bar: 'bg-red-500' }
                : c.threat >= 4
                ? { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', bar: 'bg-orange-500' }
                : { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', bar: 'bg-green-500' }
              const pct = Math.min(c.threat / 10, 1) * 100
              const stars = '★'.repeat(Math.floor(c.rating)) + (c.rating % 1 >= 0.5 ? '★' : '') + '☆'.repeat(5 - Math.ceil(c.rating))
              return `
                <div class="rounded-lg border ${colors.border} ${colors.bg} p-4 hover:shadow-md transition-shadow">
                  <div class="flex items-start justify-between mb-3">
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="text-xs font-medium text-gray-400">#${i+1}</span>
                        <h3 class="font-semibold text-gray-900">${c.name}</h3>
                      </div>
                      <div class="flex items-center gap-0.5">
                        <span class="text-yellow-400 text-sm">${stars}</span>
                        <span class="ml-1 text-xs text-gray-500">${c.rating}</span>
                      </div>
                    </div>
                    <div class="px-2 py-1 rounded text-xs font-bold ${colors.text} ${colors.bg} border ${colors.border}">${c.threat.toFixed(1)}</div>
                  </div>
                  <div class="mb-3">
                    <div class="flex items-center justify-between text-xs text-gray-500 mb-1">
                      <span>Threat Level</span>
                      <span>${pct.toFixed(0)}%</span>
                    </div>
                    <div class="w-full h-2 bg-white rounded-full overflow-hidden">
                      <div class="h-full rounded-full ${colors.bar}" style="width: ${pct}%"></div>
                    </div>
                  </div>
                  <div class="flex items-center justify-between text-xs text-gray-500">
                    <span>${c.reviews.toLocaleString()} reviews</span>
                    ${c.promos > 0 ? `<span class="text-blue-600 font-medium">${c.promos} promotion${c.promos > 1 ? 's' : ''} ▼</span>` : ''}
                  </div>
                </div>
              `
            }).join('')}
          </div>

          <!-- AI Insights -->
          <div class="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-6">
            <div class="flex items-center gap-2 mb-4">
              <div class="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                <span class="text-indigo-600 text-sm font-bold">AI</span>
              </div>
              <h2 class="text-lg font-semibold text-gray-900">Strategic Insights</h2>
            </div>
            <div class="text-sm text-gray-700 leading-relaxed space-y-3">
              <p><strong>Top Competitors:</strong> Zara leads with the highest threat score (8.9) driven by massive review volume (3,201). Pantaloons follows closely with strong customer engagement and active promotions.</p>
              <p><strong>Key Findings:</strong></p>
              <ul class="list-disc ml-5 space-y-1">
                <li>Zara and Pantaloons dominate with high visibility and review engagement</li>
                <li>H&M is running the most aggressive promotional strategy (4 active campaigns)</li>
                <li>Manyavar holds a premium position with highest rating (4.5) despite fewer reviews</li>
                <li>Shoppers Stop benefits from brand recognition but lower organic engagement</li>
              </ul>
              <p><strong>Recommendations:</strong></p>
              <ul class="list-disc ml-5 space-y-1">
                <li>Avoid direct price competition with Zara/H&M — focus on niche differentiation</li>
                <li>Target the premium ethnic/occasion wear segment where Manyavar has less promotion activity</li>
                <li>Invest in review generation to improve visibility scores</li>
                <li>Consider location-based promotions during peak shopping seasons at Select City Walk</li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    `
  })
  await page.screenshot({ path: 'screenshots/04-results-full.png', fullPage: true })
  console.log('✓ Full results captured')

  // Screenshot 5: Mobile view of results
  await page.setViewport({ width: 390, height: 844 })
  await page.screenshot({ path: 'screenshots/05-mobile-view.png', fullPage: true })
  console.log('✓ Mobile view captured')

  await browser.close()
  console.log('\nAll screenshots saved to screenshots/')
}

main().catch(console.error)
