import React, { useEffect, useState } from 'react';
import { getDashboardStats } from '../services/api';
import {
    ShieldAlert, ShieldCheck, Activity, Globe, Mail,
    Clock, ArrowUpRight, TrendingUp, AlertCircle,
    Zap, Filter, RefreshCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StatCard = ({ title, value, label, icon: Icon, color, trend }) => (
    <div className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] group hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}-500/5 blur-[60px] rounded-full -mr-16 -mt-16`} />

        <div className="flex items-start justify-between mb-6 relative z-10">
            <div className={`p-4 rounded-2xl bg-${color}-50 border border-${color}-100/50 group-hover:scale-110 transition-transform duration-500`}>
                <Icon size={24} className={`text-${color}-600`} />
            </div>
            {trend && (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
                    <TrendingUp size={12} className="text-emerald-600" />
                    <span className="text-[10px] font-bold text-emerald-700">{trend}%</span>
                </div>
            )}
        </div>

        <div className="relative z-10">
            <h4 className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{title}</h4>
            <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-slate-900 tracking-tighter">{value}</span>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">{label}</span>
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');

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

    if (loading) return (
        <div className="min-h-[85vh] flex flex-col items-center justify-center gap-8">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-slate-100 rounded-full" />
                <div className="w-16 h-16 border-4 border-t-blue-600 rounded-full animate-spin absolute top-0 left-0" />
            </div>
            <div className="flex flex-col items-center gap-2">
                <p className="text-slate-900 font-bold text-lg">Synchronizing Security Intel</p>
                <p className="text-slate-400 text-sm font-medium">Scanning network nodes for real-time data...</p>
            </div>
        </div>
    );

    const totalScans = (stats?.url_stats?.total_scans || 0) + (stats?.email_stats?.total_scans || 0);
    const totalThreats = (stats?.url_stats?.phishing_detected || 0) + (stats?.email_stats?.phishing_detected || 0);

    return (
        <div className="min-h-screen bg-slate-50/50 pb-20">
            {/* Glossy Header */}
            <div className="bg-white border-b border-slate-100 sticky top-20 z-40 backdrop-blur-md bg-white/80">
                <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 bg-blue-600 text-[10px] font-black text-white rounded uppercase tracking-widest">Live Console</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        </div>
                        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Security Intelligence</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={fetchStats}
                            className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all hover:shadow-lg shadow-slate-200"
                        >
                            <RefreshCcw size={20} />
                        </button>
                        <div className="h-14 px-6 bg-slate-900 rounded-[1.25rem] flex items-center justify-center gap-4 shadow-xl shadow-slate-900/10">
                            <Zap size={18} className="text-amber-400" />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Protection Level</span>
                                <span className="text-white text-sm font-bold leading-none">Maximum Active</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-8 py-12">
                {/* Visual Analytics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    <StatCard
                        title="Network Activity"
                        value={totalScans}
                        label="Scans"
                        icon={Activity}
                        color="blue"
                        trend={12}
                    />
                    <StatCard
                        title="Neutralized"
                        value={totalThreats}
                        label="Threats"
                        icon={ShieldAlert}
                        color="red"
                        trend={5}
                    />
                    <StatCard
                        title="Auto-Blocked"
                        value={stats?.url_stats?.blocked_count || 0}
                        label="Links"
                        icon={Filter}
                        color="amber"
                    />
                    <StatCard
                        title="Verified Safe"
                        value={totalScans - totalThreats}
                        label="CLEARED"
                        icon={ShieldCheck}
                        color="emerald"
                    />
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                    {/* Activity Feed Container */}
                    <div className="xl:col-span-2 space-y-10">
                        {/* URL Activity */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white border border-slate-100 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden"
                        >
                            <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-blue-50 rounded-2xl"><Globe size={22} className="text-blue-600" /></div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900">Live Traffic Logs</h2>
                                        <p className="text-slate-400 text-sm font-medium">Real-time website reachability scans.</p>
                                    </div>
                                </div>
                                <button className="px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-600 transition-colors uppercase tracking-widest">
                                    Export CSV
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-50/50 text-slate-400 uppercase text-[10px] font-black tracking-widest">
                                            <th className="px-10 py-6">Timestamp</th>
                                            <th className="px-10 py-6">Inbound URL</th>
                                            <th className="px-10 py-6">Decision</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {stats?.url_stats?.recent_scans?.length > 0 ? (
                                            stats.url_stats.recent_scans.map((scan, idx) => (
                                                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                                                    <td className="px-10 py-7">
                                                        <div className="flex items-center gap-2 text-slate-400 font-bold text-[11px]">
                                                            <Clock size={12} />
                                                            {scan.time}
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-7">
                                                        <div className="text-slate-700 text-[13px] font-bold max-w-[320px] truncate group-hover:text-blue-600 transition-colors" title={scan.url}>
                                                            {scan.url}
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-7">
                                                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${scan.result === 'Phishing'
                                                                ? 'bg-red-50 text-red-600 border border-red-100'
                                                                : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                                            }`}>
                                                            <div className={`w-1.5 h-1.5 rounded-full ${scan.result === 'Phishing' ? 'bg-red-500' : 'bg-emerald-500'}`} />
                                                            {scan.result === 'Phishing' ? 'Blocked' : 'Verified'}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr><td colSpan="3" className="px-10 py-24 text-center text-slate-300 font-bold italic">No active traffic monitored.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>

                        {/* Email Logs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white border border-slate-100 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden"
                        >
                            <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-indigo-50 rounded-2xl"><Mail size={22} className="text-indigo-600" /></div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900">Email Safety Audit</h2>
                                        <p className="text-slate-400 text-sm font-medium">Text analysis for credential harvesting.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-2">
                                {stats?.email_stats?.recent_scans?.length > 0 ? (
                                    <div className="grid grid-cols-1 gap-1">
                                        {stats.email_stats.recent_scans.map((scan, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-8 rounded-3xl hover:bg-slate-50 transition-all group">
                                                <div className="flex items-center gap-6">
                                                    <div className="text-slate-400 font-bold text-[10px] uppercase tracking-widest w-12">{scan.time}</div>
                                                    <div className="text-slate-600 text-sm font-medium italic line-clamp-1 max-w-sm">"{scan.preview}"</div>
                                                </div>
                                                <div className="flex items-center gap-8">
                                                    <div className="flex flex-col items-end gap-1.5">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Risk Score</span>
                                                            <span className={`text-sm font-black ${scan.risk_score > 50 ? 'text-red-600' : 'text-emerald-600'}`}>{scan.risk_score}%</span>
                                                        </div>
                                                        <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                            <div className={`h-full transition-all duration-1000 ${scan.risk_score > 50 ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${scan.risk_score}%` }} />
                                                        </div>
                                                    </div>
                                                    <ChevronRight size={18} className="text-slate-200 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="px-10 py-24 text-center text-slate-300 font-bold italic">No email content audited.</div>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar Analytics */}
                    <div className="space-y-10">
                        {/* Protection Summary */}
                        <div className="bg-slate-900 p-10 rounded-[3rem] text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-[60px] rounded-full -mr-24 -mt-24 pointer-events-none" />
                            <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
                                <Zap size={18} className="text-amber-400" />
                                Security Efficiency
                            </h3>
                            <div className="space-y-8 relative z-10">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">True Detection Rate</p>
                                        <p className="text-3xl font-bold">98.4%</p>
                                    </div>
                                    <TrendingUp className="text-emerald-400" size={24} />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        <span>System Health</span>
                                        <span className="text-emerald-400">Optimal</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 w-[94%]" />
                                    </div>
                                </div>
                                <div className="pt-6 border-t border-slate-800 grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest mb-1">Uptime</p>
                                        <p className="text-sm font-bold">99.98%</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest mb-1">Response</p>
                                        <p className="text-sm font-bold">142ms</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Alerts Sticky */}
                        <div className="bg-white border border-slate-100 p-10 rounded-[3rem] shadow-sm">
                            <h3 className="text-base font-bold text-slate-900 mb-6 flex items-center gap-3">
                                <AlertCircle size={18} className="text-red-500" />
                                Potential Threats
                            </h3>
                            <div className="space-y-6">
                                {totalThreats > 0 ? (
                                    <div className="p-5 bg-red-50 rounded-2xl border border-red-100">
                                        <p className="text-red-800 text-sm font-bold mb-1">High Risk Detected</p>
                                        <p className="text-red-600/70 text-xs font-medium">{totalThreats} patterns identified as malicious today.</p>
                                    </div>
                                ) : (
                                    <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100">
                                        <p className="text-emerald-800 text-sm font-bold mb-1">All Clear</p>
                                        <p className="text-emerald-600/70 text-xs font-medium">No major security breaches detected in current scans.</p>
                                    </div>
                                )}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs">1</div>
                                        <div className="text-xs font-bold text-slate-600">Verify login impersonations</div>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs">2</div>
                                        <div className="text-xs font-bold text-slate-600">Review flagged email patterns</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
