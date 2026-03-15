import { Droplet, Activity, RefreshCw } from 'lucide-react';
import Chart from '../components/Chart';

// Mock Data
const tankHistoricalData = [
    { time: '08:00', level: 85 },
    { time: '10:00', level: 75 },
    { time: '12:00', level: 60 },
    { time: '14:00', level: 45 },
    { time: '16:00', level: 90 }, // Pump turned on
    { time: '18:00', level: 88 },
];

const tanks = [
    { id: 1, name: 'Main Reservoir', capacity: 50000, current: 42500, status: 'filling', pump: 'ON' },
    { id: 2, name: 'Sector A Overhead', capacity: 10000, current: 2000, status: 'low', pump: 'OFF' },
    { id: 3, name: 'Sector B Overhead', capacity: 15000, current: 12000, status: 'stable', pump: 'OFF' },
];

const TankMonitoring = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Water Tank Monitoring</h1>
                    <p className="text-slate-500 text-sm mt-1">Real-time stats and pump controls.</p>
                </div>
                <button className="btn-primary">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                </button>
            </div>

            {/* Tanks Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {tanks.map(tank => {
                    const percentage = (tank.current / tank.capacity) * 100;
                    let levelColor = 'bg-primary-500';
                    if (percentage < 30) levelColor = 'bg-rose-500';
                    else if (percentage < 60) levelColor = 'bg-amber-500';

                    return (
                        <div key={tank.id} className="card-premium p-6 flex flex-col items-center">
                            <h3 className="font-semibold text-slate-800 mb-4">{tank.name}</h3>

                            {/* Visual Tank Indicator */}
                            <div className="relative w-32 h-40 border-4 border-slate-200 rounded-t-lg rounded-b-xl overflow-hidden bg-slate-50 mb-6">
                                <div
                                    className={`absolute bottom-0 w-full transition-all duration-1000 ease-in-out ${levelColor}`}
                                    style={{ height: `${percentage}%` }}
                                >
                                    {/* Wave effect overlay */}
                                    <div className="absolute top-0 w-full h-full bg-white opacity-10 animate-pulse"></div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center font-bold text-slate-800 z-10 drop-shadow-md">
                                    {Math.round(percentage)}%
                                </div>
                            </div>

                            <div className="w-full space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Capacity:</span>
                                    <span className="font-medium">{tank.capacity.toLocaleString()} L</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Current Level:</span>
                                    <span className="font-medium">{tank.current.toLocaleString()} L</span>
                                </div>
                                <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                                    <span className="text-slate-500 text-sm flex items-center">
                                        <Activity className="w-4 h-4 mr-1" /> Pump Status
                                    </span>
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${tank.pump === 'ON' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                                        {tank.pump}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Historical Data Chart */}
            <div className="mt-8">
                <Chart
                    title="Historical Output - Main Reservoir (%)"
                    data={tankHistoricalData}
                    dataKey="level"
                    color="#14b8a6"
                />
            </div>
        </div>
    );
};

export default TankMonitoring;