import React from 'react';
import { motion } from 'framer-motion';
import {
    ShieldAlert, ShieldCheck, AlertCircle, Info,
    Fingerprint, Activity, Clock, Server, Search, CheckCircle2
} from 'lucide-react';

const ResultCard = ({ result }) => {
    const isPhishing = result.prediction === 'Phishing';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full mt-12"
        >
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                {/* Clean Header */}
                <div className={`p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 ${isPhishing ? 'bg-red-50/30' : 'bg-emerald-50/30'}`}>
                    <div className="flex items-center gap-5">
                        <div className={`p-4 rounded-2xl ${isPhishing ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                            {isPhishing ? <ShieldAlert size={32} /> : <ShieldCheck size={32} />}
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900">
                                {isPhishing ? 'Scam Found' : 'Everything looks safe'}
                            </h3>
                            <p className="text-slate-500 font-medium truncate max-w-[300px]" title={result.url || "Resource Analysis"}>
                                {result.url || "Analysis Complete."}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex flex-col items-end mr-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Danger Score</span>
                            <span className={`text-2xl font-bold ${isPhishing ? 'text-red-500' : 'text-emerald-500'}`}>
                                {result.risk_score}<span className="text-sm opacity-30">/100</span>
                            </span>
                        </div>
                        <Search size={24} className={isPhishing ? 'text-red-400' : 'text-emerald-400'} />
                    </div>
                </div>

                {/* Simplified Info Grid */}
                <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Simplified Reasons */}
                    <div className="space-y-5">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Info size={14} className="text-blue-500" />
                            Why we flagged this
                        </h4>
                        <div className="space-y-3">
                            {result.reasons?.map((reason, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-start gap-4 p-4 bg-slate-50 border border-slate-100 rounded-2xl transition-all"
                                >
                                    <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${isPhishing ? 'bg-red-400' : 'bg-emerald-400'}`} />
                                    <span className="text-sm text-slate-600 font-medium">{reason}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Metadata */}
                    <div className="space-y-5">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Activity size={14} className="text-indigo-500" />
                            Security Details
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                                <Clock size={16} className="text-slate-400 mb-3" />
                                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Checked</p>
                                <p className="text-sm text-slate-800 font-bold">Just Now</p>
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                                <CheckCircle2 size={16} className="text-slate-400 mb-3" />
                                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Our System</p>
                                <p className="text-sm text-slate-800 font-bold">PhishGuard 3.0</p>
                            </div>
                        </div>
                        <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl">
                            <p className="text-xs text-blue-700 leading-relaxed font-medium">
                                PhishGuard is always learning. Even if a link looks safe, please be careful when sharing your personal info and passwords.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ResultCard;
