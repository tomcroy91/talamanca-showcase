import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Maximize2, LandPlot, Calendar, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { properties, formatCurrency, formatNumber, formatPercent } from '../data/properties';

export default function PropertyDetail() {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Property not found</h2>
        <Link to="/portfolio" className="text-navy hover:underline">Back to portfolio</Link>
      </div>
    );
  }

  const barData = [
    { name: 'Purchase Price', value: property.purchasePrice, color: '#94a3b8' },
    { name: 'Capex', value: property.capex, color: '#1e3a5f' },
    { name: 'Current Value', value: property.currentValuation, color: '#16a34a' },
  ];

  const uplift = ((property.currentValuation / property.totalCost - 1) * 100).toFixed(0);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Rolling';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
  };

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-navy-dark to-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white no-underline transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{property.name}</h1>
              <div className="flex items-center gap-2 mt-2">
                <MapPin className="w-4 h-4 text-white/60" />
                <span className="text-white/70">{property.address}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/15 text-white text-xs font-medium px-3 py-1 rounded-full">
                {property.type}
              </span>
              <span className="bg-white/15 text-white text-xs font-medium px-3 py-1 rounded-full">
                {property.subType}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Row */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <MetricBox label="Current Value" value={formatCurrency(property.currentValuation)} />
            <MetricBox label="Passing Rent" value={`${formatCurrency(property.passingRent)} p.a.`} />
            <MetricBox label="Yield on Value" value={formatPercent(property.yieldOnValue)} accent />
            <MetricBox label="Total Area" value={`${formatNumber(property.totalSqft)} sq ft`} icon={<Maximize2 className="w-4 h-4 text-gray-400" />} />
            <MetricBox label="Site Area" value={`${property.siteArea} acres`} icon={<LandPlot className="w-4 h-4 text-gray-400" />} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left column — Tenant Schedule + Details */}
          <div className="lg:col-span-2 space-y-10">
            {/* Tenant Schedule */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Tenant Schedule</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Tenant</th>
                      <th className="text-left py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Unit</th>
                      <th className="text-right py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Rent p.a.</th>
                      <th className="text-left py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Lease Start</th>
                      <th className="text-left py-3 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Lease End</th>
                      <th className="text-left py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {property.tenants.map((t, i) => (
                      <tr key={i} className="border-b border-gray-100">
                        <td className="py-3 pr-4 font-medium text-gray-900">{t.name}</td>
                        <td className="py-3 pr-4 text-gray-600">{t.unit}</td>
                        <td className="py-3 pr-4 text-right font-medium text-gray-900">{formatCurrency(t.rentPA)}</td>
                        <td className="py-3 pr-4 text-gray-600 hidden sm:table-cell">{formatDate(t.leaseStart)}</td>
                        <td className="py-3 pr-4 text-gray-600 hidden sm:table-cell">{formatDate(t.leaseEnd)}</td>
                        <td className="py-3 text-gray-600">{t.reviewType}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-gray-200">
                      <td className="py-3 pr-4 font-semibold text-gray-900" colSpan={2}>Total</td>
                      <td className="py-3 pr-4 text-right font-bold text-gray-900">
                        {formatCurrency(property.passingRent)}
                      </td>
                      <td colSpan={3} />
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Property Details */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Property Details</h2>
              <div className="bg-gray-50 rounded-lg p-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <DetailRow label="Acquisition Date" value={formatDate(property.acquisitionDate)} />
                  <DetailRow label="Number of Units" value={property.numberOfUnits} />
                  <DetailRow label="Total Area" value={`${formatNumber(property.totalSqft)} sq ft`} />
                  <DetailRow label="Site Area" value={`${property.siteArea} acres`} />
                  <DetailRow label="Yield on Cost" value={formatPercent(property.yieldOnCost)} />
                  <DetailRow label="Yield on Value" value={formatPercent(property.yieldOnValue)} />
                </div>
                {property.notes && (
                  <p className="mt-4 text-sm text-gray-600 leading-relaxed border-t border-gray-200 pt-4">
                    {property.notes}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right column — Value-Add Story */}
          <div className="space-y-8">
            {/* Value-Add Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                The Value-Add Story
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                {property.valueAddStory}
              </p>

              {/* Bar Chart */}
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} layout="vertical" margin={{ left: 0, right: 10, top: 5, bottom: 5 }}>
                    <XAxis type="number" tickFormatter={(v) => formatCurrency(v)} tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={100} />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {barData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Uplift badge */}
              <div className="bg-green-50 rounded-lg p-4 mt-4 text-center">
                <p className="text-xs text-green-600 uppercase tracking-wider mb-1">Total Uplift</p>
                <p className="text-2xl font-bold text-green-700">+{uplift}%</p>
                <p className="text-xs text-green-600 mt-1">on total cost of {formatCurrency(property.totalCost)}</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-navy/5 rounded-lg p-5">
              <h4 className="text-sm font-semibold text-navy mb-3">Investment Summary</h4>
              <div className="space-y-2.5 text-sm">
                <SummaryRow label="Purchase Price" value={formatCurrency(property.purchasePrice)} />
                <SummaryRow label="Capex Invested" value={formatCurrency(property.capex)} />
                <div className="border-t border-navy/10 pt-2.5">
                  <SummaryRow label="Total Cost" value={formatCurrency(property.totalCost)} bold />
                </div>
                <SummaryRow label="Current Value" value={formatCurrency(property.currentValuation)} green />
                <SummaryRow label="Capital Gain" value={formatCurrency(property.capitalGain)} green />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function MetricBox({ label, value, icon, accent }) {
  return (
    <div>
      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
        {icon}
        {label}
      </p>
      <p className={`text-lg font-semibold ${accent ? 'text-green-700' : 'text-gray-900'}`}>{value}</p>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  );
}

function SummaryRow({ label, value, bold, green }) {
  return (
    <div className="flex justify-between">
      <span className={`text-gray-600 ${bold ? 'font-semibold' : ''}`}>{label}</span>
      <span className={`font-medium ${green ? 'text-green-700' : bold ? 'font-bold text-gray-900' : 'text-gray-900'}`}>{value}</span>
    </div>
  );
}
