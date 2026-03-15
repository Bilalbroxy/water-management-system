import { AlertTriangle, MapPin, Activity } from 'lucide-react';

const pipelineSegments = [
    { id: 'PL-101', name: 'Main Feeder to Sector A', flowRate: 450, expectedFlow: 450, status: 'normal', lastChecked: '10 mins ago' },
    { id: 'PL-102', name: 'Sector A Distribution', flowRate: 120, expectedFlow: 125, status: 'normal', lastChecked: '12 mins ago' },
    { id: 'PL-103', name: 'Sector B Distribution', flowRate: 85, expectedFlow: 200, status: 'leak detected', lastChecked: 'Just now' },
    { id: 'PL-104', name: 'Sector C Feeder', flowRate: 210, expectedFlow: 215, status: 'normal', lastChecked: '15 mins ago' },
];

const LeakageDetection = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Leakage Detection System</h1>
                <p className="text-slate-500 text-sm mt-1">Monitor pipeline flow rates to detect anomalies and leaks.</p>
            </div>

            {/* Alert Banner for Leaks */}
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between shadow-sm">
                <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                    <div className="bg-rose-100 p-3 rounded-full text-rose-600">
                        <AlertTriangle className="w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-rose-800">Leak Detected in Sector B!</h2>
                        <p className="text-rose-600 text-sm">Abnormal pressure drop and flow mismatch detected.</p>
                    </div>
                </div>
                <button className="bg-rose-600 hover:bg-rose-700 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-sm">
                    Dispatch Maintenance Team
                </button>
            </div>

            {/* Network Overview */}
            <div className="card-premium p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-6">Pipeline Flow Overview</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {pipelineSegments.map((segment) => (
                        <div
                            key={segment.id}
                            className={`p-4 rounded-xl border ${segment.status === 'leak detected' ? 'bg-rose-50 border-rose-200 shadow-sm' : 'bg-white border-slate-100 shadow-sm'}`}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">{segment.id}</span>
                                {segment.status === 'leak detected' ? (
                                    <span className="animate-pulse w-2 h-2 rounded-full bg-rose-500"></span>
                                ) : (
                                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                )}
                            </div>
                            <h4 className="font-semibold text-slate-800 mb-2 truncate" title={segment.name}>{segment.name}</h4>

                            <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500 flex items-center"><Activity className="w-3 h-3 mr-1" /> Flow:</span>
                                    <span className={`font-medium ${segment.status === 'leak detected' ? 'text-rose-600' : 'text-slate-800'}`}>
                                        {segment.flowRate} L/s
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Expected:</span>
                                    <span className="font-medium text-slate-800">{segment.expectedFlow} L/s</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Map Placeholder */}
                <div className="bg-slate-100 rounded-xl h-96 relative border border-slate-200 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 pattern-grid-lg text-slate-200 opacity-50"></div>
                    <div className="relative z-10 text-center">
                        <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                        <p className="text-slate-500 font-medium">GIS Map Integration Area</p>
                        <p className="text-xs text-slate-400 mt-1">Real-time leak localization map will render here.</p>
                    </div>

                    {/* Simulated Leak Marker */}
                    <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 z-20">
                        <div className="relative flex">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500 cursor-pointer" title="Leak localized here: Sector B"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeakageDetection;