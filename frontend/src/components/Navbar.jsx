import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    ShieldCheck, Search,
    Mail, LogOut, Layout, Clock
} from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate('/landing');
    };

    if (!user) return null;

    return (
        <nav className="border-b border-slate-100 bg-white/70 backdrop-blur-xl sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Brand Logo */}
                <Link to={user.role === 'admin' ? '/dashboard' : '/'} className="flex items-center gap-2.5 group">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 transition-transform group-hover:scale-105">
                        <ShieldCheck className="text-white" size={22} />
                    </div>
                    <span className="text-xl font-bold text-slate-900 tracking-tight">PhishGuard</span>
                </Link>

                {/* Role-Based Navigation */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center bg-slate-50 p-1 rounded-2xl border border-slate-100">
                        {user.role === 'user' ? (
                            <>
                                <Link
                                    to="/"
                                    className={`px-5 py-2.5 rounded-xl transition-all text-sm font-semibold flex items-center gap-2 ${isActive('/')
                                        ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/50'
                                        : 'text-slate-500 hover:text-slate-900'
                                        }`}
                                >
                                    <Search size={16} />
                                    <span className="hidden sm:inline">Check Links</span>
                                </Link>
                                <Link
                                    to="/email-analysis"
                                    className={`px-5 py-2.5 rounded-xl transition-all text-sm font-semibold flex items-center gap-2 ${isActive('/email-analysis')
                                        ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/50'
                                        : 'text-slate-500 hover:text-slate-900'
                                        }`}
                                >
                                    <Mail size={16} />
                                    <span className="hidden sm:inline">Scan Email</span>
                                </Link>
                                <Link
                                    to="/history"
                                    className={`px-5 py-2.5 rounded-xl transition-all text-sm font-semibold flex items-center gap-2 ${isActive('/history')
                                        ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/50'
                                        : 'text-slate-500 hover:text-slate-900'
                                        }`}
                                >
                                    <Clock size={16} />
                                    <span className="hidden sm:inline">Activity Log</span>
                                </Link>
                            </>
                        ) : (
                            <Link
                                to="/dashboard"
                                className={`px-5 py-2.5 rounded-xl transition-all text-sm font-semibold flex items-center gap-2 shadow-sm ${isActive('/dashboard')
                                    ? 'bg-blue-600 text-white shadow-blue-600/20'
                                    : 'bg-white text-slate-400 hover:text-slate-900'
                                    }`}
                            >
                                <Layout size={16} />
                                <span>Security Dashboard</span>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Profile Section */}
                <div className="flex items-center gap-5">
                    <div className="hidden sm:flex flex-col items-end">
                        <span className="text-sm font-bold text-slate-900">{user?.username}</span>
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${user?.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-blue-50 text-blue-600'
                            }`}>
                            {user?.role} Access
                        </span>
                    </div>
                    <div className="w-px h-6 bg-slate-200" />
                    <button
                        onClick={handleLogout}
                        className="p-2.5 rounded-xl bg-slate-50 hover:bg-red-50 hover:text-red-500 border border-slate-200 hover:border-red-100 transition-all text-slate-400 group"
                        title="Sign Out"
                    >
                        <LogOut size={18} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
