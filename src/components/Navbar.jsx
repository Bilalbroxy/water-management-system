import { Bell, User, Menu } from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
    return (
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10 shadow-sm">
            <div className="flex items-center">
                <button
                    onClick={toggleSidebar}
                    className="md:hidden text-slate-500 hover:text-slate-700 mr-4"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <h2 className="text-xl font-semibold text-slate-800 hidden sm:block">Gram Panchayat Portal</h2>
            </div>

            <div className="flex items-center space-x-4">
                <button className="relative text-slate-500 hover:text-primary-600 transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="flex items-center space-x-2 pl-4 border-l border-slate-200">
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold border border-primary-200">
                        <User className="w-4 h-4" />
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm font-medium text-slate-700">Operator</p>
                        <p className="text-xs text-slate-500">Panchayat GP</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
