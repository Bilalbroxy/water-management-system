import { Activity, Beaker, Thermometer } from 'lucide-react';
import Chart from '../components/Chart';
import DashboardCard from '../components/DashboardCard';

const qualityData = [
    { time: '08:00', ph: 7.2, turbidity: 0.8 },
    { time: '10:00', ph: 7.3, turbidity: 0.9 },
    { time: '12:00', ph: 7.1, turbidity: 1.2 },
    { time: '14:00', ph: 7.4, turbidity: 1.0 },
    { time: '16:00', ph: 7.2, turbidity: 0.8 },
    { time: '18:00', ph: 7.5, turbidity: 0.7 },
];

const WaterQuality = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Water Quality Monitoring</h1>
                <p className="text-slate-500 text-sm mt-1">Track pH, Turbidity, and Temperature metrics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <DashboardCard
                    title="Average pH Level"
                    value="7.2"
                    unit="pH"
                    icon={Beaker}
                    trend="up"
                    trendValue="0.1"
                    colorClass="bg-emerald-500"
                />
                <DashboardCard
                    title="Turbidity"
                    value="0.8"
                    unit="NTU"
                    icon={Activity}
                    trend="down"
                    trendValue="0.2"
                    colorClass="bg-blue-500"
                />
                <DashboardCard
                    title="Water Temperature"
                    value="24"
                    unit="°C"
                    icon={Thermometer}
                    colorClass="bg-amber-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <Chart
                    title="pH Level Variation (Last 12 Hours)"
                    data={qualityData}
                    dataKey="ph"
                    color="#10b981"
                />
                <Chart
                    title="Turbidity Levels (NTU)"
                    data={qualityData}
                    dataKey="turbidity"
                    color="#3b82f6"
                />
            </div>

            <div className="card-premium p-6 mt-8">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Quality Assurance Log</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm whitespace-nowrap">
                        <thead className="uppercase tracking-wider border-b-2 border-slate-200 text-slate-500">
                            <tr>
                                <th scope="col" className="px-6 py-4">Time</th>
                                <th scope="col" className="px-6 py-4">Source</th>
                                <th scope="col" className="px-6 py-4">pH</th>
                                <th scope="col" className="px-6 py-4">Turbidity</th>
                                <th scope="col" className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {qualityData.map((data, idx) => (
                                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                                    <td className="px-6 py-4 font-medium text-slate-900">{data.time}</td>
                                    <td className="px-6 py-4">Main Treatment Plant</td>
                                    <td className="px-6 py-4">{data.ph}</td>
                                    <td className="px-6 py-4">{data.turbidity}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs font-bold">Standard</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default WaterQuality;