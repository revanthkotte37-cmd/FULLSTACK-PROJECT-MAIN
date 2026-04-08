import React from 'react';

export const DashboardCard = ({
  title,
  value,
  icon: Icon,
  subtitle,
  color = 'blue',
  trend,
  trendDirection,
}) => {
  const colorClasses = {
    blue: 'from-blue-600/90 to-indigo-600/80 shadow-[0_8px_30px_rgba(79,70,229,0.25)] border-blue-400/30',
    green: 'from-emerald-500/90 to-teal-600/80 shadow-[0_8px_30px_rgba(16,185,129,0.25)] border-emerald-400/30',
    yellow: 'from-amber-500/90 to-orange-500/80 shadow-[0_8px_30px_rgba(245,158,11,0.25)] border-amber-400/30',
    red: 'from-rose-500/90 to-red-600/80 shadow-[0_8px_30px_rgba(225,29,72,0.25)] border-rose-400/30',
    purple: 'from-fuchsia-600/90 to-purple-600/80 shadow-[0_8px_30px_rgba(192,38,211,0.25)] border-fuchsia-400/30',
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} border backdrop-blur-xl rounded-2xl p-7 text-white transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_15px_40px_rgba(0,0,0,0.15)] overflow-hidden relative group`}>
      {/* Decorative background glow */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p className="text-sm font-semibold tracking-wide text-white/80 uppercase">{title}</p>
          <h3 className="text-4xl font-extrabold mt-3 tracking-tight drop-shadow-sm">{value}</h3>
          {subtitle && <p className="text-sm font-medium text-white/80 mt-2">{subtitle}</p>}
        </div>
        {Icon && <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/5"><Icon size={34} className="text-white drop-shadow-md" /></div>}
      </div>
      {trend && (
        <div className={`flex items-center space-x-2 text-sm font-bold mt-4 px-3 py-1.5 rounded-lg inline-flex backdrop-blur-md bg-black/10 border ${trendDirection === 'up' ? 'border-green-400/20 text-green-100' : 'border-red-400/20 text-red-100'}`}>
          <span>{trendDirection === 'up' ? '▲' : '▼'} {trend}</span>
        </div>
      )}
    </div>
  );
};

