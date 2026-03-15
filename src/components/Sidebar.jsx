import { NavLink } from 'react-router-dom';
import { Home, Droplet, Activity, AlertTriangle, Wrench } from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard', icon: Home, path: '/' },
        { name: 'Tank Monitoring', icon: Droplet, path: '/tanks' },
        { name: 'Water Quality', icon: Activity, path: '/quality' },
        { name: 'Leakage Detection', icon: AlertTriangle, path: '/leakage' },
        { name: 'Maintenance', icon: Wrench, path: '/maintenance' },
    ];

    return (
        <div className="hidden md:flex flex-col w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 shadow-xl z-20 transition-all duration-300">
            <div className="p-6 flex items-center space-x-3">
                <Droplet className="text-primary-500 w-8 h-8 flex-shrink-0" />
                <span className="text-xl font-bold tracking-tight">JalDash</span>
            </div>
            <nav className="flex-1 px-4 mt-6 space-y-2 overflow-y-auto">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`
                        }
                    >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="font-medium">{item.name}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-slate-800">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-2">System Status</p>
                    <div className="flex items-center">
                        <span className="relative flex h-3 w-3 mr-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
                        </span>
                        <span className="text-primary-400 font-medium text-sm">All Systems Nominal</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
