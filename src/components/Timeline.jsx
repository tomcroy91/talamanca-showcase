import { Link } from 'react-router-dom';
import { formatCurrency } from '../data/properties';

export default function Timeline({ deals }) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

      <div className="space-y-8">
        {deals.map((deal, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div key={deal.id} className="relative">
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-navy rounded-full border-4 border-white shadow -translate-x-1/2 z-10" />

              {/* Card */}
              <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                <Link
                  to={`/portfolio/${deal.id}`}
                  className="block bg-white rounded-lg border border-gray-200 p-4 hover:border-navy/30 hover:shadow-md transition-all no-underline"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-navy/10 text-navy text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      {deal.date}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-gray-900 mb-1">{deal.property}</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400 text-xs">Cost</span>
                      <p className="text-gray-700 font-medium">{formatCurrency(deal.totalCost)}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 text-xs">Value Now</span>
                      <p className="text-green-700 font-medium">{formatCurrency(deal.currentValue)}</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
