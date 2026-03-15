import { Droplet, Activity, AlertTriangle, Battery } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import Chart from '../components/Chart';
import AlertBox from '../components/AlertBox';

// Mock Data
const waterUsageData = [
    { time: '00:00', usage: 120 },
    { time: '04:00', usage: 80 },
    { time: '08:00', usage: 450 },
    { time: '12:00', usage: 320 },
    { time: '16:00', usage: 380 },
    { time: '20:00', usage: 210 },
    { time: '24:00', usage: 100 },
];

const alertsData = [
    { id: 1, title: 'Low Water Level', message: 'Main reservoir tank level drops below 20%.', time: '10 mins ago', severity: 'high' },
    { id: 2, title: 'Leak Detected', message: 'Abnormal pressure drop in Sector 4 pipeline.', time: '1 hr ago', severity: 'medium' },
    { id: 3, title: 'Maintenance Due', message: 'Pump 2 requires scheduled oil change.', time: '5 hrs ago', severity: 'low' },
];

const Dashboard = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">System Overview</h1>
                    <p className="text-slate-500 text-sm mt-1">Real-time monitoring of rural piped water supply.</p>
                </div>
                <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                    <span className="text-sm font-medium text-slate-700">Live Updates</span>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard
                    title="Total Water Supplied"
                    value="1.2M"
                    unit="Liters"
                    icon={Droplet}
                    trend="up"
                    trendValue="12%"
                    colorClass="bg-blue-500"
                />
                <DashboardCard
                    title="Active Pumps"
                    value="4"
                    unit="/ 5"
                    icon={Activity}
                    colorClass="bg-emerald-500"
                />
                <DashboardCard
                    title="Active Alerts"
                    value="3"
                    icon={AlertTriangle}
                    trend="down"
                    trendValue="2"
                    colorClass="bg-rose-500"
                />
                <DashboardCard
                    title="Overall Efficiency"
                    value="94"
                    unit="%"
                    icon={Battery}
                    trend="up"
                    trendValue="4%"
                    colorClass="bg-primary-500"
                />
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 space-y-6">
                    <Chart
                        data={waterUsageData}
                        title="Hourly Water Usage (Liters)"
                        dataKey="usage"
                        color="#0ea5e9"
                    />
                </div>
                <div className="xl:col-span-1">
                    <AlertBox alerts={alertsData} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;