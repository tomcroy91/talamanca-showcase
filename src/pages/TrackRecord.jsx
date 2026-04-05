import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Timeline from '../components/Timeline';
import { acquisitionTimeline, portfolioGrowth, trackRecordStats, growthNarratives, formatCurrency, formatNumber } from '../data/properties';

export default function TrackRecord() {
  const gavChartData = portfolioGrowth.map(d => ({
    year: d.year.replace('FY', ''),
    GAV: d.gav,
    Rent: d.rent,
    Properties: d.properties,
  }));

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-navy-dark to-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Track Record</h1>
          <p className="text-white/60 max-w-2xl">
            {trackRecordStats.totalDeals} deals in {trackRecordStats.yearsActive} years. Every acquisition
            profitable. {trackRecordStats.gavGrowth} in portfolio value.
          </p>
        </div>
      </section>

      {/* Summary Stats */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatBlock label="Capital Deployed" value={formatCurrency(trackRecordStats.totalCapitalDeployed)} />
            <StatBlock label="Value Created" value={formatCurrency(trackRecordStats.totalValueCreated)} accent />
            <StatBlock label="Avg Return on Cost" value="107%" accent />
            <StatBlock label="Avg Gap Between Deals" value={`${trackRecordStats.avgGapBetweenDeals} months`} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-16">
        {/* Portfolio Growth Chart */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Portfolio Growth</h2>
          <p className="text-gray-500 text-sm mb-8">
            Gross Asset Value from FY2020 to FY2025
          </p>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="h-72 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gavChartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gavGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1e3a5f" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1e3a5f" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={(v) => `£${(v / 1000000).toFixed(1)}M`} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    formatter={(value, name) => [formatCurrency(value), name]}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '13px' }}
                  />
                  <Area type="monotone" dataKey="GAV" stroke="#1e3a5f" strokeWidth={2.5} fill="url(#gavGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Acquisition Timeline */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Acquisition Timeline</h2>
          <p className="text-gray-500 text-sm mb-8">
            From our first deal in October 2019 to our most recent in December 2025
          </p>
          <Timeline deals={acquisitionTimeline} />
        </section>

        {/* Growth Story */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">The Growth Story</h2>
          <div className="space-y-4">
            {growthNarratives.map((item, index) => (
              <div key={item.year} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-16 text-right">
                  <span className="text-sm font-semibold text-navy">{item.year}</span>
                </div>
                <div className="flex-shrink-0 w-3 h-3 rounded-full bg-navy mt-1.5" />
                <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Value Creation Table */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Value Creation Summary</h2>
          <p className="text-gray-500 text-sm mb-6">
            Every deal showing purchase price, investment, and current value
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Property</th>
                  <th className="text-left py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                  <th className="text-right py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Purchase</th>
                  <th className="text-right py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Capex</th>
                  <th className="text-right py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Cost</th>
                  <th className="text-right py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Value Now</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Uplift</th>
                </tr>
              </thead>
              <tbody>
                {acquisitionTimeline.map((deal) => {
                  const uplift = ((deal.currentValue / deal.totalCost - 1) * 100).toFixed(0);
                  return (
                    <tr key={deal.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 pr-4 font-medium text-gray-900">{deal.property}</td>
                      <td className="py-3 pr-4 text-gray-600">{deal.date}</td>
                      <td className="py-3 pr-4 text-right text-gray-700">{formatCurrency(deal.price)}</td>
                      <td className="py-3 pr-4 text-right text-gray-700">{formatCurrency(deal.capex)}</td>
                      <td className="py-3 pr-4 text-right font-medium text-gray-900">{formatCurrency(deal.totalCost)}</td>
                      <td className="py-3 pr-4 text-right font-semibold text-green-700">{formatCurrency(deal.currentValue)}</td>
                      <td className="py-3 text-right">
                        <span className="bg-green-50 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                          +{uplift}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200">
                  <td className="py-3 pr-4 font-bold text-gray-900" colSpan={2}>Combined</td>
                  <td className="py-3 pr-4 text-right font-semibold text-gray-900">{formatCurrency(3402700)}</td>
                  <td className="py-3 pr-4 text-right font-semibold text-gray-900">{formatCurrency(1200000)}</td>
                  <td className="py-3 pr-4 text-right font-bold text-gray-900">{formatCurrency(4602700)}</td>
                  <td className="py-3 pr-4 text-right font-bold text-green-700">{formatCurrency(9527002)}</td>
                  <td className="py-3 text-right">
                    <span className="bg-green-50 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
                      +107%
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

function StatBlock({ label, value, accent }) {
  return (
    <div>
      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-xl font-bold ${accent ? 'text-green-700' : 'text-gray-900'}`}>{value}</p>
    </div>
  );
}
