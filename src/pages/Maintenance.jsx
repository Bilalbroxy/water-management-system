import { Calendar, CheckCircle, Clock, Activity } from 'lucide-react';

const maintenanceTasks = [
    { id: 1, title: 'Inspect Main Reservoir Pump', date: '2026-03-16', status: 'pending', priority: 'high', assignedTo: 'Ramesh K.' },
    { id: 2, title: 'Clean Sector A Filters', date: '2026-03-18', status: 'scheduled', priority: 'medium', assignedTo: 'Suresh P.' },
    { id: 3, title: 'Fix Sector B Leakage', date: '2026-03-15', status: 'in-progress', priority: 'high', assignedTo: 'Mahesh B.' },
    { id: 4, title: 'Monthly Quality Calibration', date: '2026-03-10', status: 'completed', priority: 'low', assignedTo: 'Dr. Anita Desai' },
];

const getStatusColor = (status) => {
    switch (status) {
        case 'completed': return 'bg-emerald-100 text-emerald-700';
        case 'in-progress': return 'bg-blue-100 text-blue-700';
        case 'pending': return 'bg-rose-100 text-rose-700';
        case 'scheduled': default: return 'bg-slate-100 text-slate-700';
    }
};

const Maintenance = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Maintenance & Repairs</h1>
                    <p className="text-slate-500 text-sm mt-1">Schedule and track O&M tasks.</p>
                </div>
                <button className="btn-primary">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Task
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Task Summary */}
                <div className="md:col-span-1 space-y-6">
                    <div className="card-premium p-6">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4">Task Summary</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl">
                                <span className="text-slate-600 flex items-center"><Clock className="w-4 h-4 mr-2 text-amber-500" /> Pending</span>
                                <span className="font-bold text-slate-800">1</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl">
                                <span className="text-slate-600 flex items-center"><Activity className="w-4 h-4 mr-2 text-blue-500" /> In Progress</span>
                                <span className="font-bold text-slate-800">1</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl">
                                <span className="text-slate-600 flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-emerald-500" /> Completed (Month)</span>
                                <span className="font-bold text-slate-800">12</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Task List */}
                <div className="md:col-span-2">
                    <div className="card-premium p-6 h-full">
                        <h3 className="text-lg font-semibold text-slate-800 mb-6">Upcoming & Recent Tasks</h3>
                        <div className="space-y-4">
                            {maintenanceTasks.map(task => (
                                <div key={task.id} className="p-4 border border-slate-100 rounded-xl hover:shadow-md transition-shadow duration-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div>
                                        <div className="flex items-center space-x-3 mb-1">
                                            <h4 className="font-semibold text-slate-800">{task.title}</h4>
                                            {task.priority === 'high' && (
                                                <span className="bg-rose-100 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">High Priority</span>
                                            )}
                                        </div>
                                        <p className="text-sm text-slate-500">Assigned to: {task.assignedTo} • Due: {task.date}</p>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${getStatusColor(task.status)}`}>
                                            {task.status.replace('-', ' ')}
                                        </span>
                                        <button className="text-primary-600 hover:text-primary-800 text-sm font-medium hover:underline">
                                            View
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Maintenance;