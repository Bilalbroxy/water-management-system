import { AlertTriangle, Droplet, Wrench, XCircle } from 'lucide-react';

const alertConfig = {
    high: { icon: XCircle, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100' },
    medium: { icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' },
    low: { icon: Wrench, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100' },
    info: { icon: Droplet, color: 'text-primary-500', bg: 'bg-primary-50', border: 'border-primary-100' },
};

const AlertBox = ({ alerts }) => {
    return (
        <div className="card-premium p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-slate-800">Recent Alerts</h3>
                <span className="text-sm font-medium text-primary-600 cursor-pointer hover:underline">View All</span>
            </div>

            <div className="space-y-4">
                {alerts.length === 0 ? (
                    <p className="text-slate-500 text-sm text-center py-4">No active alerts at the moment.</p>
                ) : (
                    alerts.map((alert) => {
                        const config = alertConfig[alert.severity] || alertConfig.info;
                        const Icon = config.icon;

                        return (
                            <div
                                key={alert.id}
                                className={`p-4 rounded-xl border ${config.bg} ${config.border} flex items-start space-x-3 transition-all hover:shadow-sm`}
                            >
                                <div className={`mt-0.5 ${config.color}`}>
                                    <Icon className="w-5 h-5 flex-shrink-0" />
                                </div>
                                <div className="flex-1">
                                    <h4 className={`text-sm font-semibold text-slate-800 mb-1`}>{alert.title}</h4>
                                    <p className="text-sm text-slate-600 mb-2">{alert.message}</p>
                                    <p className="text-xs font-medium text-slate-400">{alert.time}</p>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default AlertBox;
