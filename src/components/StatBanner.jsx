import { Building, PoundSterling, Maximize2, CheckCircle } from 'lucide-react';

const stats = [
  { icon: Building, label: 'Properties', value: '8', sublabel: 'Across Central Scotland' },
  { icon: PoundSterling, label: 'Portfolio Value', value: '£9.5M', sublabel: 'Current GAV' },
  { icon: Maximize2, label: 'Total Area', value: '109,000+', sublabel: 'Square feet' },
  { icon: CheckCircle, label: 'Track Record', value: '100%', sublabel: 'All deals profitable' },
];

export default function StatBanner() {
  return (
    <div className="bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map(({ icon: Icon, label, value, sublabel }) => (
            <div key={label} className="text-center">
              <Icon className="w-6 h-6 text-white/50 mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-white">{value}</div>
              <div className="text-xs text-white/50 uppercase tracking-wider mt-1">{sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
