import React, { useEffect, useState } from 'react';
import { getDashboardStats } from '../services/api';
import {
    LayoutDashboard, Shield, ShieldAlert, ShieldCheck,
    Activity, Globe, Mail, Users, ChevronRight,
    AlertTriangle, BarChart3, Clock, ArrowUpRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, label, icon: Icon, color }) => (
    <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)] group hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
            <div className={`p-4 rounded-2xl bg-${color}-50/50 border border-${color}-100 group-hover:scale-110 transition-transform duration-500`}>
                <Icon size={24} className={`text-${color}-600`} />
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">
                <Clock size={10} />
                REAL-TIME
            </div>
        </div>
        <div>
            <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{title}</h4>
            <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-slate-900 tracking-tight">{value}</span>
                <span className="text-slate-400 text-xs font-medium">{label}</span>
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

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
        <div className="min-h-[80vh] flex flex-col items-center justify-center gap-6">
            <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">Synchronizing Intel...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50/50">
            {/* Simple Sub-Header */}
            <div className="bg-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-6 py-10 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Safety Overview</h1>
                        <p className="text-slate-500 text-sm font-medium">Monitor all scanned content and blocked threats across the network.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-10 px-4 bg-emerald-50 rounded-2xl flex items-center gap-2 border border-emerald-100">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">System Live</span>
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* Statistics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    <StatCard
                        title="Total Network Scans"
                        value={(stats?.url_stats?.total_scans || 0) + (stats?.email_stats?.total_scans || 0)}
                        label="checks"
                        icon={Activity}
                        color="blue"
                    />
                    <StatCard
                        title="Verified Threats"
                        value={(stats?.url_stats?.phishing_detected || 0) + (stats?.email_stats?.phishing_detected || 0)}
                        label="detected"
                        icon={ShieldAlert}
                        color="red"
                    />
                    <StatCard
                        title="Automatic Blocks"
                        value={stats?.url_stats?.blocked_count || 0}
                        label="enforced"
                        icon={AlertTriangle}
                        color="amber"
                    />
                    <StatCard
                        title="Safe Interaction"
                        value={(stats?.url_stats?.safe_detected || 0) + (stats?.email_stats?.safe_detected || 0)}
                        label="cleared"
                        icon={ShieldCheck}
                        color="emerald"
                    />
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                    {/* URL Activity */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white border border-slate-100 rounded-[2.5rem] shadow-sm overflow-hidden"
                    >
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                            <h2 className="text-base font-bold text-slate-900 flex items-center gap-3">
                                <div className="p-2 bg-blue-50 rounded-lg"><Globe size={18} className="text-blue-600" /></div>
                                Recent Website Checks
                            </h2>
                            <button className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 uppercase tracking-wider">
                                View Full Log <ArrowUpRight size={14} />
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50/50 text-slate-400 uppercase text-[10px] font-bold tracking-widest">
                                    <tr>
                                        <th className="px-8 py-5">Time</th>
                                        <th className="px-8 py-5">Destination URL</th>
                                        <th className="px-8 py-5">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {stats?.url_stats?.recent_scans?.length > 0 ? (
                                        stats.url_stats.recent_scans.map((scan, idx) => (
                                            <tr key={idx} className="hover:bg-slate-50/30 transition-colors group">
                                                <td className="px-8 py-5 text-slate-400 font-medium text-[11px]">{scan.time}</td>
                                                <td className="px-8 py-5">
                                                    <div className="text-slate-700 text-sm font-semibold max-w-[240px] truncate" title={scan.url}>
                                                        {scan.url}
                                                    </div>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${scan.result === 'Phishing'
                                                            ? 'bg-red-50 text-red-600 border border-red-100'
                                                            : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                                        }`}>
                                                        {scan.result === 'Phishing' ? 'SCAM' : 'SAFE'}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="3" className="px-8 py-20 text-center text-slate-300 font-medium italic text-sm">Waiting for incoming scan data...</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>

                    {/* Email Activity */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white border border-slate-100 rounded-[2.5rem] shadow-sm overflow-hidden"
                    >
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                            <h2 className="text-base font-bold text-slate-900 flex items-center gap-3">
                                <div className="p-2 bg-indigo-50 rounded-lg"><Mail size={18} className="text-indigo-600" /></div>
                                Recent Email Audits
                            </h2>
                            <button className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 uppercase tracking-wider">
                                Export Logs <ArrowUpRight size={14} />
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50/50 text-slate-400 uppercase text-[10px] font-bold tracking-widest">
                                    <tr>
                                        <th className="px-8 py-5">Time</th>
                                        <th className="px-8 py-5">Content Summary</th>
                                        <th className="px-8 py-5">Danger</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {stats?.email_stats?.recent_scans?.length > 0 ? (
                                        stats.email_stats.recent_scans.map((scan, idx) => (
                                            <tr key={idx} className="hover:bg-slate-50/30 transition-colors group">
                                                <td className="px-8 py-5 text-slate-400 font-medium text-[11px]">{scan.time}</td>
                                                <td className="px-8 py-5">
                                                    <div className="text-slate-600 text-[13px] italic line-clamp-1 max-w-[200px]">"{scan.preview}"</div>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden w-16 hidden sm:block">
                                                            <div className={`h-full ${scan.risk_score > 50 ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${scan.risk_score}%` }} />
                                                        </div>
                                                        <span className="text-[11px] font-bold text-slate-700">{scan.risk_score}%</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="3" className="px-8 py-20 text-center text-slate-300 font-medium italic text-sm">No email data analyzed today.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
