import { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { properties, portfolioStats, formatCurrency, formatNumber } from '../data/properties';

const typeFilters = ['All', ...new Set(properties.map(p => p.subType))];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? properties
    : properties.filter(p => p.subType === activeFilter);

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-navy-dark to-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Our Portfolio</h1>
          <p className="text-white/60 max-w-2xl">
            {portfolioStats.numberOfProperties} industrial properties across Central Scotland,
            totalling {formatNumber(portfolioStats.totalSqft)} sq ft with a combined value of {formatCurrency(portfolioStats.totalGAV)}.
          </p>
        </div>
      </section>

      {/* Summary strip */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div>
              <span className="text-gray-400">Total Passing Rent</span>
              <span className="ml-2 font-semibold text-gray-900">{formatCurrency(portfolioStats.totalPassingRent)} p.a.</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-300" />
            <div>
              <span className="text-gray-400">Capital Deployed</span>
              <span className="ml-2 font-semibold text-gray-900">{formatCurrency(portfolioStats.totalCapitalDeployed)}</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-300" />
            <div>
              <span className="text-gray-400">Avg Yield on Cost</span>
              <span className="ml-2 font-semibold text-green-700">16.2%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters + Grid */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {typeFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-navy text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Property grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No properties match this filter.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
