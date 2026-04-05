import { Building2, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Building2 className="w-6 h-6 text-white/80" />
              <span className="text-lg font-semibold tracking-tight">Talamanca</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Industrial property investment across Central Scotland.
              Building value through hands-on asset management and strategic acquisition.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-white/70 hover:text-white no-underline transition-colors">Home</Link>
              <Link to="/portfolio" className="text-sm text-white/70 hover:text-white no-underline transition-colors">Portfolio</Link>
              <Link to="/track-record" className="text-sm text-white/70 hover:text-white no-underline transition-colors">Track Record</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:info@talamanca.co.uk" className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white no-underline transition-colors">
                <Mail className="w-4 h-4" />
                info@talamanca.co.uk
              </a>
              <a href="tel:+447000000000" className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white no-underline transition-colors">
                <Phone className="w-4 h-4" />
                07XXX XXX XXX
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6">
          <p className="text-xs text-white/40 text-center">
            &copy; {new Date().getFullYear()} Talamanca Property Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
