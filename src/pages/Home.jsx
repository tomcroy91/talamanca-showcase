import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import StatBanner from '../components/StatBanner';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';

// Top 4 properties by current valuation
const featured = [...properties]
  .sort((a, b) => b.currentValuation - a.currentValuation)
  .slice(0, 4);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-widest text-white/50 mb-4">Talamanca Property</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Industrial Property
              <br />
              <span className="text-white/80">Investment</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-2xl">
              We acquire undervalued industrial properties across Central Scotland,
              add value through hands-on refurbishment, and create long-term income
              from quality tenants on institutional-grade leases.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 bg-white text-navy font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors no-underline text-sm"
              >
                View Portfolio
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/track-record"
                className="inline-flex items-center gap-2 border border-white/30 text-white font-medium px-6 py-3 rounded-lg hover:bg-white/10 transition-colors no-underline text-sm"
              >
                Our Track Record
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <StatBanner />

      {/* About */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">About Talamanca</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Talamanca is an active industrial property investment platform operating across
              Central Scotland. Since our first acquisition in October 2019, we have assembled
              a portfolio of eight properties with a combined value of over £9.5 million.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our approach is straightforward: we identify off-market or undervalued industrial
              assets, invest in targeted refurbishment to unlock latent value, and secure strong
              tenants on long-term leases. Every deal we have completed has been profitable, with
              an average return of over 100% on capital deployed.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Properties</h2>
              <p className="text-gray-500 mt-2">Our highest-value holdings</p>
            </div>
            <Link
              to="/portfolio"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-navy-light no-underline transition-colors"
            >
              View all properties
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="sm:hidden mt-6 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy no-underline"
            >
              View all properties
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Looking to bring us a deal?
          </h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            We are always looking for off-market industrial opportunities in Central Scotland.
            If you have a property that fits our criteria, we would love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="mailto:info@talamanca.co.uk"
              className="flex items-center gap-2.5 text-white/80 hover:text-white no-underline transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span className="text-sm font-medium">info@talamanca.co.uk</span>
            </a>
            <a
              href="tel:+447000000000"
              className="flex items-center gap-2.5 text-white/80 hover:text-white no-underline transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="text-sm font-medium">07XXX XXX XXX</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
