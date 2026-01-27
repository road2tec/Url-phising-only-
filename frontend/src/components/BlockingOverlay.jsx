import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, AlertTriangle, ArrowLeft, Lock, Globe, CheckCircle2 } from 'lucide-react';

const BlockingOverlay = ({ result, onBack }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center p-6"
        >
            {/* Soft Red Background Decoration */}
            <div className="absolute inset-0 opacity-[0.4] pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-red-100/50 blur-[120px] rounded-full" />
            </div>

            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-2xl bg-white border border-red-200 rounded-[2.5rem] p-10 md:p-14 shadow-2xl relative z-10 text-center"
            >
                <div className="inline-flex p-6 bg-red-50 rounded-3xl mb-8 border border-red-100">
                    <ShieldAlert className="text-red-600" size={56} />
                </div>

                <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                    Website Blocked
                </h1>

                <p className="text-slate-600 text-lg mb-10 max-w-md mx-auto leading-relaxed">
                    Our system has blocked this link because it looks like a <span className="text-red-600 font-bold underline underline-offset-4 decoration-red-200">scam attempting to steal your data</span>.
                </p>

                <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 mb-10 text-left">
                    <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-200">
                        <div className="flex items-center gap-3">
                            <Globe size={18} className="text-slate-400" />
                            <span className="text-sm font-semibold text-slate-700 truncate max-w-[200px]">{result.url}</span>
                        </div>
                        <div className="bg-red-600 text-white px-4 py-1.5 rounded-full shadow-lg shadow-red-600/20">
                            <span className="text-[10px] font-bold tracking-widest uppercase">Danger: {result.risk_score}%</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-2">
                            Reason for block
                        </div>
                        {result.reasons?.map((reason, i) => (
                            <div key={i} className="flex items-start gap-3 text-sm text-slate-600">
                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                                <span className="font-medium">{reason}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={onBack}
                        className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all shadow-xl shadow-slate-900/10"
                    >
                        <ArrowLeft size={18} />
                        Go Back to Safety
                    </button>
                    <button
                        disabled
                        className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-white text-slate-400 font-bold rounded-2xl border border-slate-200 cursor-not-allowed"
                    >
                        <Lock size={18} />
                        Visit Anyway (Blocked)
                    </button>
                </div>

                <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <CheckCircle2 size={12} />
                    Scan Protection Active by PhishGuard
                </div>
            </motion.div>
        </motion.div>
    );
};

export default BlockingOverlay;
