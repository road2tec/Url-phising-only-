import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, Mail, Clock, Search, Trash2, AlertCircle, CheckCircle2 } from 'lucide-react';

const History = () => {
    const [history, setHistory] = useState([]);
    const [filter, setFilter] = useState('all'); // all, url, email

    useEffect(() => {
        const savedHistory = JSON.parse(localStorage.getItem('scanHistory') || '[]');
        setHistory(savedHistory.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
    }, []);

    const clearHistory = () => {
        if (window.confirm('Are you sure you want to clear your entire scan history?')) {
            localStorage.removeItem('scanHistory');
            setHistory([]);
        }
    };

    const filteredHistory = history.filter(item => {
        if (filter === 'all') return true;
        return item.type === filter;
    });

    const getIcon = (type) => {
        return type === 'url' ? <Globe size={18} className="text-blue-500" /> : <Mail size={18} className="text-indigo-500" />;
    };

    const formatDate = (isoString) => {
        return new Date(isoString).toLocaleString('en-US', {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <div className="min-h-screen bg-slate-50/50 pb-20 font-sans">
            {/* Header */}
            <div className="bg-white border-b border-slate-100 sticky top-0 z-30">
                <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-900/10">
                            <Clock className="text-white" size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Activity Log</h1>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Your Local Scan History</p>
                        </div>
                    </div>
                    {history.length > 0 && (
                        <button
                            onClick={clearHistory}
                            className="flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors text-xs font-bold uppercase tracking-wider"
                        >
                            <Trash2 size={16} />
                            Clear Log
                        </button>
                    )}
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 mt-10">
                {/* Filters */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${filter === 'all' ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'bg-white text-slate-500 hover:bg-slate-100'}`}
                    >
                        All Scans
                    </button>
                    <button
                        onClick={() => setFilter('url')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${filter === 'url' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white text-slate-500 hover:bg-slate-100'}`}
                    >
                        <Globe size={14} /> Web Links
                    </button>
                    <button
                        onClick={() => setFilter('email')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${filter === 'email' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-white text-slate-500 hover:bg-slate-100'}`}
                    >
                        <Mail size={14} /> Emails
                    </button>
                </div>

                {filteredHistory.length > 0 ? (
                    <div className="space-y-4">
                        {filteredHistory.map((item, index) => (
                            <motion.div
                                key={item.id || index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
                            >
                                <div className="flex items-start gap-4 overflow-hidden">
                                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${item.type === 'url' ? 'bg-blue-50' : 'bg-indigo-50'}`}>
                                        {getIcon(item.type)}
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.type === 'url' ? 'URL Analysis' : 'Email Content Check'}</span>
                                            <span className="text-[10px] text-slate-300">•</span>
                                            <span className="text-[10px] font-medium text-slate-400">{formatDate(item.timestamp)}</span>
                                        </div>
                                        <h3 className="text-slate-900 font-bold truncate max-w-lg" title={item.content}>
                                            {item.content}
                                        </h3>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 shrink-0 pl-14 md:pl-0">
                                    <div className="text-right">
                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Result</div>
                                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${(item.result === 'Phishing' || item.result === 'Scam')
                                                ? 'bg-red-50 text-red-600'
                                                : 'bg-emerald-50 text-emerald-600'
                                            }`}>
                                            {(item.result === 'Phishing' || item.result === 'Scam')
                                                ? <AlertCircle size={14} />
                                                : <CheckCircle2 size={14} />
                                            }
                                            {item.result}
                                        </div>
                                    </div>
                                    <div className="w-px h-10 bg-slate-100 hidden md:block" />
                                    <div className="text-right min-w-[80px]">
                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Risk</div>
                                        <div className={`text-xl font-bold ${(item.risk_score > 50) ? 'text-red-500' : 'text-emerald-500'}`}>
                                            {item.risk_score}%
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 bg-white rounded-[2.5rem] border border-slate-100 border-dashed">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                            <Search size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">No History Found</h3>
                        <p className="text-slate-500 max-w-sm mx-auto">Your recent scan activity will appear here once you start using the tools.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default History;
