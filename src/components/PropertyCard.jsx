import { Link } from 'react-router-dom';
import { MapPin, Maximize2, Users, TrendingUp } from 'lucide-react';
import { formatCurrency, formatNumber, formatPercent } from '../data/properties';

export default function PropertyCard({ property }) {
  const location = property.address.split(',').slice(-1)[0].trim();
  const headlineTenant = property.tenants[0]?.name || 'TBC';

  return (
    <Link
      to={`/portfolio/${property.id}`}
      className="group block bg-white rounded-lg border border-gray-200 hover:border-navy/30 hover:shadow-lg transition-all duration-300 no-underline overflow-hidden"
    >
      {/* Gradient header */}
      <div className="bg-gradient-to-r from-navy to-navy-light p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-white font-semibold text-lg leading-tight">{property.name}</h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <MapPin className="w-3.5 h-3.5 text-white/60" />
              <span className="text-white/70 text-sm">{location}</span>
            </div>
          </div>
          <span className="bg-white/15 text-white text-xs font-medium px-2.5 py-1 rounded-full">
            {property.subType}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Key metrics */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Valuation</p>
            <p className="text-lg font-semibold text-gray-900">{formatCurrency(property.currentValuation)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Passing Rent</p>
            <p className="text-lg font-semibold text-gray-900">{formatCurrency(property.passingRent)} p.a.</p>
          </div>
        </div>

        {/* Details row */}
        <div className="flex items-center gap-4 text-sm text-gray-500 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{formatNumber(property.totalSqft)} sq ft</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            <span>{headlineTenant}</span>
          </div>
        </div>

        {/* Yield */}
        <div className="flex items-center gap-1.5 mt-3 text-sm">
          <TrendingUp className="w-3.5 h-3.5 text-green-600" />
          <span className="text-green-700 font-medium">{formatPercent(property.yieldOnValue)} yield</span>
        </div>
      </div>
    </Link>
  );
}
