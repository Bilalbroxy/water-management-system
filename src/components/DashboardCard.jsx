const DashboardCard = ({ title, value, unit, icon: Icon, trend, trendValue, colorClass }) => {
    return (
        <div className="card-premium p-6 flex flex-col justify-between h-full relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                    <h3 className="text-slate-500 font-medium text-sm block mb-1">{title}</h3>
                    <div className="flex items-baseline space-x-1">
                        <span className="text-3xl font-bold text-slate-800 tracking-tight">{value}</span>
                        {unit && <span className="text-sm font-medium text-slate-500">{unit}</span>}
                    </div>
                </div>
                <div className={`p-3 rounded-xl ${colorClass} bg-opacity-20 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
                </div>
            </div>

            {trend && (
                <div className="mt-2 text-sm relative z-10">
                    <span className={`font-semibold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {trend === 'up' ? '↑' : '↓'} {trendValue}
                    </span>
                    <span className="text-slate-400 ml-2">vs last week</span>
                </div>
            )}

            {/* Background decoration */}
            <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full ${colorClass} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity duration-300`}></div>
        </div>
    );
};

export default DashboardCard;
