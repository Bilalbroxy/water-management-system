import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplet, Lock, User } from 'lucide-react';

const Login = () => {
    const [role, setRole] = useState('operator'); // 'operator' or 'admin'
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Normally handle authentication here
        // For demo purposes, we just navigate to dashboard
        navigate('/');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 pattern-grid-lg px-4">
            <div className="w-full max-w-md">
                {/* Logo block */}
                <div className="text-center mb-8 animate-fade-in">
                    <div className="mx-auto w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4">
                        <Droplet className="w-10 h-10 text-primary-500" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight">JalDash</h1>
                    <p className="text-slate-500 mt-2">Gram Panchayat Water Management System</p>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 animate-fade-in" style={{ animationDelay: '100ms' }}>

                    {/* Role Toggle */}
                    <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
                        <button
                            onClick={() => setRole('operator')}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${role === 'operator' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Operator
                        </button>
                        <button
                            onClick={() => setRole('admin')}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${role === 'admin' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Admin
                        </button>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Username / PRN</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-slate-50 focus:bg-white text-slate-900"
                                    placeholder="Enter your credential"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="password"
                                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-slate-50 focus:bg-white text-slate-900"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center text-slate-600 cursor-pointer">
                                <input type="checkbox" className="rounded border-slate-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50 mr-2" />
                                Remember me
                            </label>
                            <a href="#" className="font-medium text-primary-600 hover:text-primary-500 transition-colors">Forgot password?</a>
                        </div>

                        <button type="submit" className="w-full btn-primary py-3 rounded-xl text-lg mt-2 shadow-lg shadow-primary-500/30">
                            Sign In to Dashboard
                        </button>
                    </form>
                </div>

                <p className="text-center text-sm text-slate-400 mt-8">
                    Secure access portal for authorized Gram Panchayat personnel only.
                </p>
            </div>
        </div>
    );
};

export default Login;