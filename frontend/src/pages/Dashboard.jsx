import React, { useEffect, useState } from 'react';
import { getDashboardStats } from '../services/api';
import {
    ShieldAlert, ShieldCheck, Activity, Globe, Mail,
    BarChart3, PieChart as PieChartIcon, Clock, Filter,
    LayoutDashboard, FileText, Ban, AlertOctagon, LogOut
} from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm mb-1 ${active
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
    >
        <Icon size={18} />
        {label}
    </button>
);

const StatCard = ({ title, value, color, icon: Icon }) => {
    const colors = {
        blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
        red: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-100' },
        emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100' },
        amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100' }
    };
    const theme = colors[color] || colors.blue;

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-xl ${theme.bg} ${theme.border} border`}>
                    <Icon className={theme.text} size={20} />
                </div>
                <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider">{title}</h3>
            </div>
            <div className="text-3xl font-bold text-slate-900">{value}</div>
        </div>
    );
};

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeView, setActiveView] = useState('analytics'); // analytics, phishing, blocked, reports
    const navigate = useNavigate();
    const { logout } = useAuth();

    const fetchStats = async () => {
        try {
            const data = await getDashboardStats();
            setStats(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
        const interval = setInterval(fetchStats, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
    );

    const totalPhishing = (stats?.url_stats?.phishing_detected || 0) + (stats?.email_stats?.phishing_detected || 0);
    const totalSafe = (stats?.url_stats?.safe_detected || 0) + (stats?.email_stats?.safe_detected || 0);
    const totalScans = (stats?.url_stats?.total_scans || 0) + (stats?.email_stats?.total_scans || 0);

    const pieData = [
        { name: 'Phishing', value: totalPhishing },
        { name: 'Safe', value: totalSafe }
    ];
    const COLORS = ['#ef4444', '#10b981'];

    const barData = [
        { name: 'URL Scans', total: stats?.url_stats?.total_scans || 0, threats: stats?.url_stats?.phishing_detected || 0 },
        { name: 'Email Audits', total: stats?.email_stats?.total_scans || 0, threats: stats?.email_stats?.phishing_detected || 0 }
    ];

    // Views Content
    const renderContent = () => {
        switch (activeView) {
            case 'analytics':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <StatCard title="Total Network Scans" value={totalScans} color="blue" icon={Activity} />
                            <StatCard title="Phishing Threats" value={totalPhishing} color="red" icon={ShieldAlert} />
                            <StatCard title="Safe Traffic" value={totalSafe} color="emerald" icon={ShieldCheck} />
                            <StatCard title="Auto-Blocked" value={stats?.url_stats?.blocked_count || 0} color="amber" icon={Filter} />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Pie Chart */}
                            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                                <div className="flex items-center gap-3 mb-8">
                                    <PieChartIcon className="text-blue-600" size={20} />
                                    <h2 className="font-bold text-slate-800">Threat Distribution</h2>
                                </div>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend verticalAlign="bottom" height={36} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Bar Chart */}
                            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                                <div className="flex items-center gap-3 mb-8">
                                    <BarChart3 className="text-blue-600" size={20} />
                                    <h2 className="font-bold text-slate-800">Source Activity</h2>
                                </div>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={barData}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                            <Tooltip cursor={{ fill: '#f8fafc' }} />
                                            <Bar dataKey="total" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Total Scans" />
                                            <Bar dataKey="threats" fill="#ef4444" radius={[4, 4, 0, 0]} name="Threats Found" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'phishing':
                return (
                    <div className="bg-white rounded-3xl border border-red-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
                        <div className="p-8 border-b border-red-50 bg-red-50/10 flex items-center justify-between">
                            <h2 className="font-bold text-red-900 flex items-center gap-3">
                                <AlertOctagon className="text-red-600" size={20} />
                                Phishing Incidents
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-red-50/20 text-red-900/50 uppercase text-[10px] font-bold tracking-widest">
                                    <tr>
                                        <th className="px-8 py-5">Time</th>
                                        <th className="px-8 py-5">Target</th>
                                        <th className="px-8 py-5">Risk Level</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-red-50">
                                    {stats?.url_stats?.recent_scans?.filter(s => s.result === 'Phishing').length > 0 ? (
                                        stats.url_stats.recent_scans.filter(s => s.result === 'Phishing').map((scan, i) => (
                                            <tr key={i} className="hover:bg-red-50/20 transition-colors">
                                                <td className="px-8 py-5 text-red-400 font-bold text-xs">{scan.time}</td>
                                                <td className="px-8 py-5 text-sm font-semibold text-slate-700 max-w-sm truncate">{scan.url}</td>
                                                <td className="px-8 py-5">
                                                    <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-[10px] font-black uppercase tracking-widest">CRITICAL ({scan.risk_score}%)</span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="3" className="px-8 py-20 text-center text-slate-400 font-medium italic">No recent phishing incidents logged.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );

            case 'blocked':
                return (
                    <div className="bg-white rounded-3xl border border-rose-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
                        <div className="p-8 border-b border-rose-50 bg-rose-50/10 flex items-center justify-between">
                            <h2 className="font-bold text-rose-900 flex items-center gap-3">
                                <Ban className="text-rose-600" size={20} />
                                Blocked URLs Registry
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-rose-50/20 text-rose-900/50 uppercase text-[10px] font-bold tracking-widest">
                                    <tr>
                                        <th className="px-8 py-5">Timestamp</th>
                                        <th className="px-8 py-5">Blocked Domain</th>
                                        <th className="px-8 py-5">Intensity</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-rose-50">
                                    {stats?.url_stats?.recent_blocked?.length > 0 ? (
                                        stats.url_stats.recent_blocked.map((block, i) => (
                                            <tr key={i} className="hover:bg-rose-50/20 transition-colors">
                                                <td className="px-8 py-5 text-rose-400 font-bold text-xs">{block.time}</td>
                                                <td className="px-8 py-5 text-sm font-bold text-slate-700 max-w-sm truncate">{block.url}</td>
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-20 h-1.5 bg-rose-100 rounded-full overflow-hidden">
                                                            <div className="h-full bg-rose-500" style={{ width: `${block.risk_score}%` }} />
                                                        </div>
                                                        <span className="text-rose-600 font-black text-[10px]">{block.risk_score}%</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="3" className="px-8 py-20 text-center text-slate-400 font-medium italic">No URLs currently in the auto-block registry.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );

            case 'reports':
                return (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                            <h2 className="font-bold text-slate-800 flex items-center gap-3">
                                <FileText className="text-blue-600" size={20} />
                                Full Scan Logs
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] font-bold tracking-widest">
                                    <tr>
                                        <th className="px-8 py-5">Time</th>
                                        <th className="px-8 py-5">Scan Target</th>
                                        <th className="px-8 py-5">Outcome</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {stats?.url_stats?.recent_scans?.map((scan, i) => (
                                        <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-8 py-5 text-slate-400 font-medium text-xs">{scan.time}</td>
                                            <td className="px-8 py-5 text-sm font-medium text-slate-700 max-w-sm truncate">{scan.url}</td>
                                            <td className="px-8 py-5">
                                                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${scan.result === 'Phishing' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                                                    }`}>
                                                    {scan.result}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );

            default: return null;
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50/50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-100 p-6 flex flex-col fixed h-full z-20">
                <div className="mb-10 flex items-center gap-3 px-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <ShieldCheck className="text-white" size={20} />
                    </div>
                    <span className="font-bold text-slate-900 text-lg tracking-tight">PhishGuard</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarItem
                        icon={LayoutDashboard}
                        label="Overview"
                        active={activeView === 'analytics'}
                        onClick={() => setActiveView('analytics')}
                    />
                    <SidebarItem
                        icon={AlertOctagon}
                        label="Phishing Incidents"
                        active={activeView === 'phishing'}
                        onClick={() => setActiveView('phishing')}
                    />
                    <SidebarItem
                        icon={Ban}
                        label="Blocked Threats"
                        active={activeView === 'blocked'}
                        onClick={() => setActiveView('blocked')}
                    />
                    <SidebarItem
                        icon={FileText}
                        label="Scan Reports"
                        active={activeView === 'reports'}
                        onClick={() => setActiveView('reports')}
                    />
                </nav>

                <div className="pt-6 border-t border-slate-100">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 font-medium text-sm transition-all"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-10">
                <header className="mb-10 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight capitalize">
                            {activeView === 'analytics' ? 'Security Overview' : activeView.replace('-', ' ')}
                        </h1>
                        <p className="text-slate-500 text-sm mt-1">Real-time adminstration console.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="flex h-3 w-3 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">System Live</span>
                    </div>
                </header>

                {renderContent()}
            </main>
        </div>
    );
};

export default Dashboard;
